const { linearForecast } = require("../utils/forecasting");

function forecast(values, steps = 6) {
  return linearForecast(values, steps);
}

module.exports = { forecast };
