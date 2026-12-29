const { describe } = require("../utils/statistics");
const { correlationMatrix } = require("../utils/correlation");

function analyze(rows, numericColumns) {
  const columnValues = (col) => rows.map((r) => r[col]).filter((v) => typeof v === "number");

  const stats = {};
  for (const col of numericColumns) stats[col] = describe(columnValues(col));

  return { stats, correlations: correlationMatrix(rows, numericColumns) };
}

module.exports = { analyze };
