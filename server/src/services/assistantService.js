const { describe } = require("../utils/statistics");
const { pearson } = require("../utils/correlation");

function columnValues(dataset, col) {
  const out = [];
  for (const r of dataset.rows) {
    const v = r[col];
    if (typeof v === "number" && !Number.isNaN(v)) out.push(v);
  }
  return out;
}

function answerQuestion(dataset, question) {
  if (!dataset) {
    return { role: "ai", text: "Upload a dataset on the Datasets page and I'll analyze it for you." };
  }

  const lower = question.toLowerCase();
  const numericCols = dataset.numericColumns || [];
  const matched = numericCols.find((c) => lower.includes(c.toLowerCase())) ?? numericCols[0];

  if (!matched) {
    return {
      role: "ai",
      text: `Your dataset "${dataset.name}" has ${dataset.rows.length} rows and ${dataset.columns.length} columns, but no numeric fields were detected.`,
    };
  }

  if (/correl|relationship|compare/.test(lower) && numericCols.length >= 2) {
    const a = matched;
    const b = numericCols.find((c) => c !== a);
    const r = pearson(columnValues(dataset, a), columnValues(dataset, b));
    return {
      role: "ai",
      text: `Pearson correlation between ${a} and ${b} is ${r.toFixed(3)} — ${
        Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.3 ? "moderate" : "weak"
      } ${r > 0 ? "positive" : "negative"} relationship.`,
    };
  }

  if (/top|highest|largest|biggest/.test(lower)) {
    const sorted = [...dataset.rows]
      .filter((r) => typeof r[matched] === "number")
      .sort((a, b) => Number(b[matched]) - Number(a[matched]))
      .slice(0, 5);
    const labelCol = dataset.columns.find((c) => !numericCols.includes(c)) ?? dataset.columns[0];
    const data = sorted.map((r, i) => ({ x: String(r[labelCol] ?? `Row ${i + 1}`), y: Number(r[matched]) }));
    return { role: "ai", text: `Top 5 by ${matched}:`, chart: { col: matched, data } };
  }

  const s = describe(columnValues(dataset, matched));
  const labelCol = dataset.columns.find((c) => !numericCols.includes(c)) ?? dataset.columns[0];
  const head = dataset.rows.slice(0, 12).map((r, i) => ({
    x: String(r[labelCol] ?? i + 1),
    y: Number(r[matched]) || 0,
  }));
  return {
    role: "ai",
    text: `${matched}: mean ${s.mean.toFixed(2)}, median ${s.median.toFixed(2)}, range ${s.min.toFixed(2)} – ${s.max.toFixed(2)} across ${s.n.toLocaleString()} values.`,
    chart: { col: matched, data: head },
  };
}

module.exports = { answerQuestion };
