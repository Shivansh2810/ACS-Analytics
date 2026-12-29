import { useEffect, useSyncExternalStore } from "react";
import {
  listDashboardsRemote,
  createDashboardRemote,
  deleteDashboardRemote,
  addWidgetRemote,
  updateWidgetRemote,
  removeWidgetRemote,
} from "@/services/api";

// Dashboards are now persisted to MongoDB via the Express API. This module
// keeps a small in-memory cache (synced from the server) so the UI can read
// state synchronously via useSyncExternalStore, while every mutation is
// written through to the backend.

const ACTIVE_KEY = "insightai.dashboards.active";
const listeners = new Set();

let state = {
  dashboards: [],
  activeId: typeof window !== "undefined" ? localStorage.getItem(ACTIVE_KEY) : null,
  loaded: false,
};
let syncPromise = null;

function emit() {
  if (typeof window !== "undefined") {
    if (state.activeId) localStorage.setItem(ACTIVE_KEY, state.activeId);
    else localStorage.removeItem(ACTIVE_KEY);
  }
  state = { ...state };
  listeners.forEach((l) => l());
}

// --- Server <-> client shape mapping -------------------------------------
// The backend stores widget size as width/height; the UI (and the grid
// layout code) uses w/h. Mongoose documents come back with _id, not id.

function mapWidget(w) {
  return {
    id: w._id || w.id,
    type: w.type,
    title: w.title,
    dimension: w.dimension ?? null,
    measure: w.measure ?? null,
    agg: w.agg ?? "sum",
    limit: w.limit ?? 10,
    w: w.width ?? 4,
    h: w.height ?? 2,
  };
}

function mapDashboard(d) {
  return {
    id: d._id || d.id,
    name: d.name,
    widgets: (d.widgets || []).map(mapWidget),
    createdAt: d.createdAt ? new Date(d.createdAt).getTime() : Date.now(),
  };
}

function widgetCreatePayload(w) {
  return {
    type: w.type,
    title: w.title,
    dimension: w.dimension ?? null,
    measure: w.measure ?? null,
    agg: w.agg ?? "sum",
    limit: w.limit ?? 10,
    width: w.w ?? 4,
    height: w.h ?? 2,
  };
}

function widgetPatchPayload(patch) {
  const out = { ...patch };
  if ("w" in out) {
    out.width = out.w;
    delete out.w;
  }
  if ("h" in out) {
    out.height = out.h;
    delete out.h;
  }
  return out;
}

// --- Sync + hooks ----------------------------------------------------------

// Fetches the signed-in user's dashboards from MongoDB. Safe to call from
// multiple components; only hits the network once until forced.
export async function syncDashboards(force = false) {
  if (state.loaded && !force) return state.dashboards;
  if (!syncPromise) {
    syncPromise = listDashboardsRemote()
      .then((list) => {
        const mapped = list.map(mapDashboard);
        state.dashboards = mapped;
        if (!mapped.find((d) => d.id === state.activeId)) {
          state.activeId = mapped[0]?.id ?? null;
        }
        state.loaded = true;
        emit();
        return mapped;
      })
      .catch((err) => {
        // eslint-disable-next-line no-console
        console.error("[dashboardService] failed to load dashboards:", err);
        state.loaded = true;
        emit();
        return state.dashboards;
      })
      .finally(() => {
        syncPromise = null;
      });
  }
  return syncPromise;
}

export function useDashboards() {
  useEffect(() => {
    syncDashboards();
  }, []);
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => ({ dashboards: [], activeId: null, loaded: false })
  );
}

export function useActiveDashboard() {
  const s = useDashboards();
  return s.dashboards.find((d) => d.id === s.activeId) ?? s.dashboards[0] ?? null;
}

// --- Mutations (each writes through to MongoDB) -----------------------------

export async function createDashboard(name = "Untitled Dashboard") {
  const created = await createDashboardRemote(name);
  const d = mapDashboard(created);
  state.dashboards = [d, ...state.dashboards];
  state.activeId = d.id;
  emit();
  return d;
}

export function renameDashboard(id, name) {
  // No rename endpoint exists on the backend yet - this only updates the
  // local view for now.
  state.dashboards = state.dashboards.map((d) => (d.id === id ? { ...d, name } : d));
  emit();
}

export async function deleteDashboard(id) {
  const prev = state.dashboards;
  state.dashboards = state.dashboards.filter((d) => d.id !== id);
  if (state.activeId === id) state.activeId = state.dashboards[0]?.id ?? null;
  emit();
  try {
    await deleteDashboardRemote(id);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[dashboardService] failed to delete dashboard on server:", err);
    state.dashboards = prev;
    emit();
  }
}

export function setActiveDashboard(id) {
  state.activeId = id;
  emit();
}

const WIDGET_DEFAULTS = {
  kpi: { w: 3, h: 1, agg: "sum" },
  bar: { w: 6, h: 2, agg: "sum", limit: 10 },
  line: { w: 6, h: 2, agg: "sum", limit: 30 },
  area: { w: 6, h: 2, agg: "sum", limit: 30 },
  pie: { w: 4, h: 2, agg: "sum", limit: 6 },
  table: { w: 6, h: 2, limit: 10 },
};

export async function addWidget(dashboardId, type) {
  const d = WIDGET_DEFAULTS[type] || {};
  const draft = {
    type,
    title: defaultTitle(type),
    w: d.w ?? 4,
    h: d.h ?? 2,
    agg: d.agg,
    limit: d.limit,
  };
  try {
    const created = await addWidgetRemote(dashboardId, widgetCreatePayload(draft));
    const w = mapWidget(created);
    state.dashboards = state.dashboards.map((db) =>
      db.id === dashboardId ? { ...db, widgets: [...db.widgets, w] } : db
    );
    emit();
    return w;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[dashboardService] failed to add widget:", err);
    return null;
  }
}

export async function updateWidget(dashboardId, widgetId, patch) {
  state.dashboards = state.dashboards.map((d) =>
    d.id !== dashboardId
      ? d
      : { ...d, widgets: d.widgets.map((w) => (w.id === widgetId ? { ...w, ...patch } : w)) }
  );
  emit();
  try {
    await updateWidgetRemote(dashboardId, widgetId, widgetPatchPayload(patch));
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[dashboardService] failed to update widget:", err);
  }
}

export async function removeWidget(dashboardId, widgetId) {
  state.dashboards = state.dashboards.map((d) =>
    d.id !== dashboardId ? d : { ...d, widgets: d.widgets.filter((w) => w.id !== widgetId) }
  );
  emit();
  try {
    await removeWidgetRemote(dashboardId, widgetId);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[dashboardService] failed to remove widget:", err);
  }
}

export function reorderWidget(dashboardId, fromId, toId) {
  // Local-only: the backend has no reorder endpoint yet, so order resets
  // to insertion order on next sync/reload.
  state.dashboards = state.dashboards.map((d) => {
    if (d.id !== dashboardId) return d;
    const arr = [...d.widgets];
    const from = arr.findIndex((w) => w.id === fromId);
    const to = arr.findIndex((w) => w.id === toId);
    if (from < 0 || to < 0 || from === to) return d;
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    return { ...d, widgets: arr };
  });
  emit();
}

// Builds a real dashboard from a dataset's actual columns: picks numeric
// columns for KPI cards, a categorical column + numeric column for
// bar/pie charts, and a table preview. Used by the "Auto-generate
// dashboard" button on the Datasets page. Every widget is written to
// MongoDB as it's created.
export async function autoGenerateDashboard(dataset) {
  if (!dataset) return null;

  const numeric = dataset.numericColumns?.length ? dataset.numericColumns : [];
  const dateLike = dataset.columns.find((c) => /date|time|month|year/i.test(c));
  const categorical = dataset.columns.filter((c) => !numeric.includes(c) && c !== dateLike);

  const widgetSpecs = [];

  numeric.slice(0, 3).forEach((measure) => {
    widgetSpecs.push({
      type: "kpi",
      title: measure,
      dimension: null,
      measure,
      agg: "sum",
      limit: 10,
      w: 3,
      h: 1,
    });
  });

  if (categorical[0] && numeric[0]) {
    widgetSpecs.push({
      type: "bar",
      title: `${numeric[0]} by ${categorical[0]}`,
      dimension: categorical[0],
      measure: numeric[0],
      agg: "sum",
      limit: 10,
      w: 6,
      h: 2,
    });
  }

  if (dateLike && numeric[0]) {
    widgetSpecs.push({
      type: "line",
      title: `${numeric[0]} over ${dateLike}`,
      dimension: dateLike,
      measure: numeric[0],
      agg: "sum",
      limit: 30,
      w: 6,
      h: 2,
    });
  }

  const pieDim = categorical[1] || categorical[0];
  if (pieDim && numeric[0]) {
    widgetSpecs.push({
      type: "pie",
      title: `${numeric[0]} share by ${pieDim}`,
      dimension: pieDim,
      measure: numeric[0],
      agg: "sum",
      limit: 6,
      w: 4,
      h: 2,
    });
  }

  widgetSpecs.push({
    type: "table",
    title: "Raw data",
    dimension: null,
    measure: null,
    agg: "sum",
    limit: 10,
    w: 8,
    h: 2,
  });

  // 1. Create the dashboard on the server (gets a real Mongo _id).
  const createdDashboard = await createDashboardRemote(
    `${dataset.name.replace(/\.(csv|json|tsv)$/i, "")} Dashboard`
  );
  const dashboardId = createdDashboard._id || createdDashboard.id;

  // 2. Add each widget on the server, sequentially, so ordering is preserved.
  const widgets = [];
  for (const spec of widgetSpecs) {
    // eslint-disable-next-line no-await-in-loop
    const created = await addWidgetRemote(dashboardId, widgetCreatePayload(spec));
    widgets.push(mapWidget(created));
  }

  const dashboard = { ...mapDashboard(createdDashboard), widgets };
  state.dashboards = [dashboard, ...state.dashboards.filter((d) => d.id !== dashboard.id)];
  state.activeId = dashboard.id;
  emit();
  return dashboard;
}

function defaultTitle(t) {
  switch (t) {
    case "kpi":
      return "KPI";
    case "bar":
      return "Bar Chart";
    case "line":
      return "Line Chart";
    case "area":
      return "Area Chart";
    case "pie":
      return "Pie Chart";
    case "table":
      return "Table";
    default:
      return "Widget";
  }
}
