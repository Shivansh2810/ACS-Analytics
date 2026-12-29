const alertService = require("../services/alertService");

async function listAlerts(req, res) {
  res.json(await alertService.listAlerts());
}

async function createAlert(req, res) {
  const { name, metric, condition } = req.body || {};
  if (!name || !metric || !condition) {
    res.status(400);
    throw new Error("'name', 'metric', and 'condition' are required.");
  }
  res.status(201).json(await alertService.createAlert(req.body));
}

async function updateAlert(req, res) {
  const updated = await alertService.updateAlert(req.params.id, req.body || {});
  if (!updated) {
    res.status(404);
    throw new Error("Alert not found");
  }
  res.json(updated);
}

async function deleteAlert(req, res) {
  const deleted = await alertService.removeAlert(req.params.id);
  if (!deleted) {
    res.status(404);
    throw new Error("Alert not found");
  }
  res.status(204).end();
}

module.exports = { listAlerts, createAlert, updateAlert, deleteAlert };
