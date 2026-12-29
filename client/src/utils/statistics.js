// Descriptive statistics for a numeric array.
export function describe(values) {
  const n = values.length;
  if (n === 0) return { n: 0, mean: 0, median: 0, min: 0, max: 0, std: 0, sum: 0 };
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const sorted = [...values].sort((a, b) => a - b);
  const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
  return { n, mean, median, min: sorted[0], max: sorted[n - 1], std: Math.sqrt(variance), sum };
}
