const { pearson, correlationMatrix } = require("../utils/correlation");

function correlateColumns(a, b) {
  return pearson(a, b);
}

function correlateDataset(rows, numericColumns) {
  return correlationMatrix(rows, numericColumns);
}

module.exports = { correlateColumns, correlateDataset };
