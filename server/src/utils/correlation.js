function pearson(a, b) {
  const n = Math.min(a.length, b.length);
  if (n < 2) return 0;
  const ma = a.slice(0, n).reduce((s, v) => s + v, 0) / n;
  const mb = b.slice(0, n).reduce((s, v) => s + v, 0) / n;
  let num = 0, da = 0, db = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i] - ma, y = b[i] - mb;
    num += x * y;
    da += x * x;
    db += y * y;
  }
  const denom = Math.sqrt(da * db);
  return denom === 0 ? 0 : num / denom;
}

function correlationMatrix(rows, numericColumns) {
  const columnValues = (col) =>
    rows.map((r) => r[col]).filter((v) => typeof v === "number" && !Number.isNaN(v));

  const matrix = {};
  for (const colA of numericColumns) {
    matrix[colA] = {};
    const valuesA = columnValues(colA);
    for (const colB of numericColumns) {
      const valuesB = columnValues(colB);
      matrix[colA][colB] = colA === colB ? 1 : Number(pearson(valuesA, valuesB).toFixed(4));
    }
  }
  return matrix;
}

module.exports = { pearson, correlationMatrix };
