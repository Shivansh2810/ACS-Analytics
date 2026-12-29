// Extracts numeric values for a column from a dataset's rows.
export function columnValues(ds, col) {
  const out = [];
  for (const r of ds.rows) {
    const v = r[col];
    if (typeof v === "number" && !Number.isNaN(v)) out.push(v);
  }
  return out;
}

// Groups a dataset's rows by a dimension column and aggregates a measure
// column (sum/avg/min/max/count), returning chart-ready { name, value } data.
export function aggregate(ds, widget) {
  if (!widget.dimension || !widget.measure) return [];
  const groups = new Map();
  for (const r of ds.rows) {
    const key = String(r[widget.dimension] ?? "—");
    const val = r[widget.measure];
    if (typeof val !== "number" || Number.isNaN(val)) continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(val);
  }
  const out = [];
  for (const [name, vals] of groups) {
    let v;
    switch (widget.agg) {
      case "avg": v = vals.reduce((a, b) => a + b, 0) / vals.length; break;
      case "min": v = Math.min(...vals); break;
      case "max": v = Math.max(...vals); break;
      case "count": v = vals.length; break;
      default: v = vals.reduce((a, b) => a + b, 0);
    }
    out.push({ name, value: Number(v.toFixed(2)) });
  }
  out.sort((a, b) => b.value - a.value);
  return out.slice(0, widget.limit ?? 10);
}
