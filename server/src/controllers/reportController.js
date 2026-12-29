const reportService = require("../services/reportService");

async function listReports(req, res) {
  res.json(await reportService.listReports());
}

async function createReport(req, res) {
  const { name } = req.body || {};
  if (!name) {
    res.status(400);
    throw new Error("'name' is required.");
  }
  res.status(201).json(await reportService.createReport(req.body));
}

async function deleteReport(req, res) {
  const deleted = await reportService.removeReport(req.params.id);
  if (!deleted) {
    res.status(404);
    throw new Error("Report not found");
  }
  res.status(204).end();
}

module.exports = { listReports, createReport, deleteReport };
