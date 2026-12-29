const API_BASE = import.meta.env.VITE_API_URL || "/api";
const TOKEN_KEY = "insightai.auth.token";

export function getToken() {
  return typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = options.body instanceof FormData ? {} : { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers: { ...headers, ...options.headers } });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let message = text;
    try {
      message = JSON.parse(text).error || text;
    } catch {
      // not JSON, use raw text
    }
    throw new Error(message || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

// Fetches the seed/bootstrap data (KPIs, mock charts, team, reports, alerts, prompts)
// that the app is pre-populated with. Falls back to local mock data on failure.
export function getBootstrap() {
  return request("/bootstrap");
}

// Uploads a CSV/JSON dataset to the Express backend, which parses it and
// returns column stats. Falls back to client-side parsing if the request fails.
export function uploadDataset(file) {
  const form = new FormData();
  form.append("file", file);
  return request("/datasets/upload", { method: "POST", body: form });
}

// Fetches the signed-in user's saved datasets from MongoDB.
export function listDatasets() {
  return request("/datasets");
}

export function deleteDatasetRemote(id) {
  return request(`/datasets/${id}`, { method: "DELETE" });
}

// Dashboard CRUD, persisted to MongoDB for the signed-in user.
export function listDashboardsRemote() {
  return request("/dashboards");
}

export function createDashboardRemote(name) {
  return request("/dashboards", { method: "POST", body: JSON.stringify({ name }) });
}

export function deleteDashboardRemote(id) {
  return request(`/dashboards/${id}`, { method: "DELETE" });
}

export function addWidgetRemote(dashboardId, widget) {
  return request(`/dashboards/${dashboardId}/widgets`, { method: "POST", body: JSON.stringify(widget) });
}

export function updateWidgetRemote(dashboardId, widgetId, patch) {
  return request(`/dashboards/${dashboardId}/widgets/${widgetId}`, { method: "PATCH", body: JSON.stringify(patch) });
}

export function removeWidgetRemote(dashboardId, widgetId) {
  return request(`/dashboards/${dashboardId}/widgets/${widgetId}`, { method: "DELETE" });
}

// Sends a natural-language question plus the active dataset summary to the
// backend assistant endpoint for a heuristic AI-style answer.
export function askAssistant(payload) {
  return request("/assistant/ask", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// Server-side descriptive stats + correlation matrix for a set of rows.
export function analyzeDataset(rows, numericColumns) {
  return request("/analytics/analyze", {
    method: "POST",
    body: JSON.stringify({ rows, numericColumns }),
  });
}

// Server-side linear regression forecast for a numeric series.
export function forecastSeries(values, steps = 6) {
  return request("/analytics/forecast", {
    method: "POST",
    body: JSON.stringify({ values, steps }),
  });
}

// Alerts CRUD, persisted to MongoDB (global, not per-user).
export function listAlertsRemote() {
  return request("/alerts");
}

export function createAlertRemote(alert) {
  return request("/alerts", { method: "POST", body: JSON.stringify(alert) });
}

export function updateAlertRemote(id, patch) {
  return request(`/alerts/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
}

export function deleteAlertRemote(id) {
  return request(`/alerts/${id}`, { method: "DELETE" });
}

// Reports CRUD, persisted to MongoDB (global, not per-user).
export function listReportsRemote() {
  return request("/reports");
}

export function createReportRemote(report) {
  return request("/reports", { method: "POST", body: JSON.stringify(report) });
}

export function deleteReportRemote(id) {
  return request(`/reports/${id}`, { method: "DELETE" });
}

export function checkHealth() {
  return request("/health");
}

export function login(email, password) {
  return request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
}

export function signup(name, email, password) {
  return request("/auth/signup", { method: "POST", body: JSON.stringify({ name, email, password }) });
}
