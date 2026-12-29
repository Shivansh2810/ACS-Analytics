// Ordinary-least-squares linear regression forecast.
export function linearForecast(values, steps) {
  const n = values.length;
  if (n < 2) return Array(steps).fill(values[n - 1] ?? 0);
  const xs = Array.from({ length: n }, (_, i) => i);
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = values.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (values[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  const slope = den === 0 ? 0 : num / den;
  const intercept = my - slope * mx;
  return Array.from({ length: steps }, (_, i) => intercept + slope * (n + i));
}
