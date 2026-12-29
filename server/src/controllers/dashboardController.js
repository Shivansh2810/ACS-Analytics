const dashboardService = require("../services/dashboardService");

async function listDashboards(req, res) {
  res.json(await dashboardService.list(req.user.id));
}

async function getDashboard(req, res) {
  const dashboard = await dashboardService.get(req.user.id, req.params.id);
  if (!dashboard) {
    res.status(404);
    throw new Error("Dashboard not found");
  }
  res.json(dashboard);
}

async function createDashboard(req, res) {
  const { name } = req.body || {};
  if (!name) {
    res.status(400);
    throw new Error("Dashboard 'name' is required.");
  }
  res.status(201).json(await dashboardService.create(req.user.id, name));
}

async function deleteDashboard(req, res) {
  const deleted = await dashboardService.remove(req.user.id, req.params.id);
  if (!deleted) {
    res.status(404);
    throw new Error("Dashboard not found");
  }
  res.status(204).end();
}

async function addWidget(req, res) {
  const widget = await dashboardService.addWidget(req.user.id, req.params.id, req.body || {});
  if (!widget) {
    res.status(404);
    throw new Error("Dashboard not found");
  }
  res.status(201).json(widget);
}

async function updateWidget(req, res) {
  const widget = await dashboardService.updateWidget(req.user.id, req.params.id, req.params.widgetId, req.body || {});
  if (!widget) {
    res.status(404);
    throw new Error("Dashboard or widget not found");
  }
  res.json(widget);
}

async function removeWidget(req, res) {
  const ok = await dashboardService.removeWidget(req.user.id, req.params.id, req.params.widgetId);
  if (!ok) {
    res.status(404);
    throw new Error("Dashboard not found");
  }
  res.status(204).end();
}

module.exports = { listDashboards, getDashboard, createDashboard, deleteDashboard, addWidget, updateWidget, removeWidget };
