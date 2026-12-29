const Dashboard = require("../models/Dashboard");

function list(userId) {
  return Dashboard.find({ userId }).sort({ createdAt: -1 });
}

function get(userId, id) {
  return Dashboard.findOne({ _id: id, userId });
}

function create(userId, name) {
  return Dashboard.create({ userId, name, widgets: [] });
}

function remove(userId, id) {
  return Dashboard.findOneAndDelete({ _id: id, userId });
}

async function addWidget(userId, dashboardId, widgetInput) {
  const dashboard = await Dashboard.findOne({ _id: dashboardId, userId });
  if (!dashboard) return null;
  dashboard.widgets.push(widgetInput);
  await dashboard.save();
  return dashboard.widgets[dashboard.widgets.length - 1];
}

async function updateWidget(userId, dashboardId, widgetId, patch) {
  const dashboard = await Dashboard.findOne({ _id: dashboardId, userId });
  if (!dashboard) return null;
  const widget = dashboard.widgets.id(widgetId);
  if (!widget) return null;
  Object.assign(widget, patch);
  await dashboard.save();
  return widget;
}

async function removeWidget(userId, dashboardId, widgetId) {
  const dashboard = await Dashboard.findOne({ _id: dashboardId, userId });
  if (!dashboard) return false;
  dashboard.widgets.id(widgetId)?.deleteOne();
  await dashboard.save();
  return true;
}

module.exports = { list, get, create, remove, addWidget, updateWidget, removeWidget };
