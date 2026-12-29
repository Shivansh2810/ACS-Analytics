import { useSyncExternalStore } from "react";
import { describe } from "@/utils/statistics";
import { pearson } from "@/utils/correlation";
import { linearForecast } from "@/utils/forecasting";
import { columnValues } from "@/utils/aggregation";
import { formatBytes, timeAgo } from "@/utils/helpers";

const KEY = "insightai.datasets.v1";
const ACTIVE_KEY = "insightai.datasets.active";
const listeners = new Set();
let state = load();

function load() {
  if (typeof window === "undefined") return { datasets: [], activeId: null };
  try {
    const raw = localStorage.getItem(KEY);
    const activeId = localStorage.getItem(ACTIVE_KEY);
    return { datasets: raw ? JSON.parse(raw) : [], activeId };
  } catch {
    return { datasets: [], activeId: null };
  }
}

function persist() {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state.datasets));
  if (state.activeId) localStorage.setItem(ACTIVE_KEY, state.activeId);
  else localStorage.removeItem(ACTIVE_KEY);
}

function emit() {
  state = { ...state };
  persist();
  listeners.forEach((l) => l());
}

export function subscribe(l) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function getSnapshot() {
  return state;
}

export function useDatasets() {
  return useSyncExternalStore(subscribe, getSnapshot, () => ({ datasets: [], activeId: null }));
}

export function useActiveDataset() {
  const s = useDatasets();
  return s.datasets.find((d) => d.id === s.activeId) ?? s.datasets[0] ?? null;
}

export function setActive(id) {
  state.activeId = id;
  emit();
}

export function removeDataset(id) {
  state.datasets = state.datasets.filter((d) => d.id !== id);
  if (state.activeId === id) state.activeId = state.datasets[0]?.id ?? null;
  emit();
}

export function addDataset(d) {
  state.datasets = [d, ...state.datasets.filter((x) => x.id !== d.id)];
  state.activeId = d.id;
  emit();
}

// --- Parsing ---

function parseCSV(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return { columns: [], rows: [] };
  const splitLine = (line) => {
    const out = [];
    let cur = "";
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        if (inQ && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else inQ = !inQ;
      } else if (c === "," && !inQ) {
        out.push(cur);
        cur = "";
      } else cur += c;
    }
    out.push(cur);
    return out;
  };
  const columns = splitLine(lines[0]).map((c) => c.trim());
  const rows = lines.slice(1).map((line) => {
    const vals = splitLine(line);
    const obj = {};
    columns.forEach((col, i) => {
      const raw = (vals[i] ?? "").trim();
      if (raw === "") obj[col] = null;
      else {
        const n = Number(raw);
        obj[col] = !Number.isNaN(n) && raw !== "" ? n : raw;
      }
    });
    return obj;
  });
  return { columns, rows };
}

function inferNumericCols(columns, rows) {
  return columns.filter((c) => {
    let n = 0, total = 0;
    for (const r of rows.slice(0, 200)) {
      if (r[c] === null || r[c] === undefined) continue;
      total++;
      if (typeof r[c] === "number") n++;
    }
    return total > 0 && n / total > 0.7;
  });
}

// Parses a file entirely in the browser (fallback path).
export async function ingestFile(file) {
  const text = await file.text();
  let columns = [];
  let rows = [];
  if (file.name.toLowerCase().endsWith(".json")) {
    const data = JSON.parse(text);
    const arr = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
    if (arr.length > 0) {
      columns = Array.from(new Set(arr.flatMap((r) => Object.keys(r ?? {}))));
      rows = arr.map((r) => {
        const o = {};
        for (const c of columns) {
          const v = r?.[c];
          o[c] = v === undefined || v === null ? null : typeof v === "number" || typeof v === "string" ? v : String(v);
        }
        return o;
      });
    }
  } else {
    const parsed = parseCSV(text);
    columns = parsed.columns;
    rows = parsed.rows;
  }
  const numericColumns = inferNumericCols(columns, rows);
  const ds = {
    id: `ds_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: file.name,
    rows,
    columns,
    numericColumns,
    size: file.size,
    uploadedAt: Date.now(),
  };
  addDataset(ds);
  return ds;
}

// True only when the backend itself couldn't be reached (server down, no
// network, CORS, etc). A rejection from our own API (bad file type, too
// large, not authenticated, server error) is NOT "unreachable" and must
// NOT be silently swallowed - the user needs to know it wasn't saved to MongoDB.
function isBackendUnreachable(err) {
  return err instanceof TypeError || err?.name === "TypeError";
}

// Attempts to parse the file via the Express backend first (real server-side
// CSV/JSON parsing, persisted to MongoDB). Only falls back to local
// in-browser parsing if the API is genuinely unreachable; real errors
// (auth, validation, server) are surfaced so the user knows the dataset
// was NOT saved to the database.
export async function ingestFileSmart(file) {
  try {
    const { uploadDataset } = await import("./api");
    const ds = await uploadDataset(file);
    addDataset(ds);
    return ds;
  } catch (err) {
    if (!isBackendUnreachable(err)) {
      throw err;
    }
    // eslint-disable-next-line no-console
    console.error("[datasetService] backend unreachable, falling back to local-only parsing:", err);
    const ds = await ingestFile(file);
    ds._localOnly = true;
    return ds;
  }
}

// Pulls the signed-in user's previously saved datasets from MongoDB and
// merges them into the local store. Called once after login/signup.
export async function syncFromServer() {
  try {
    const { listDatasets } = await import("./api");
    const remote = await listDatasets();
    for (const d of remote) {
      const normalized = { ...d, id: d._id ?? d.id };
      if (!state.datasets.some((x) => x.id === normalized.id)) {
        state.datasets = [normalized, ...state.datasets];
      }
    }
    if (!state.activeId && state.datasets[0]) state.activeId = state.datasets[0].id;
    emit();
  } catch {
    // backend unreachable or user has no saved datasets yet - not an error
  }
}

// Re-exported for backward compatibility - the actual math now lives in utils/.
export { describe, pearson, linearForecast, columnValues, formatBytes, timeAgo };
