const analyticsService = require("../services/analyticsService");
const forecastingService = require("../services/forecastingService");

function analyze(req, res) {
  const { rows, numericColumns } = req.body || {};
  if (!Array.isArray(rows) || !Array.isArray(numericColumns)) {
    res.status(400);
    throw new Error("Request body must include 'rows' and 'numericColumns' arrays.");
  }
  res.json(analyticsService.analyze(rows, numericColumns));
}

function forecast(req, res) {
  const { values, steps = 6 } = req.body || {};
  if (!Array.isArray(values)) {
    res.status(400);
    throw new Error("Request body must include a 'values' array.");
  }
  res.json({ forecast: forecastingService.forecast(values, steps) });
}

module.exports = { analyze, forecast };
