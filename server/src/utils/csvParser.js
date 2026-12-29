function splitDelimitedLine(line, delimiter) {
  const out = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === delimiter && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += c;
    }
  }
  out.push(cur);
  return out;
}

function parseDelimited(text, delimiter) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return { columns: [], rows: [] };

  const columns = splitDelimitedLine(lines[0], delimiter).map((c) => c.trim());
  const rows = lines.slice(1).map((line) => {
    const values = splitDelimitedLine(line, delimiter);
    const obj = {};
    columns.forEach((col, i) => {
      const raw = (values[i] ?? "").trim();
      if (raw === "") {
        obj[col] = null;
      } else {
        const n = Number(raw);
        obj[col] = !Number.isNaN(n) && raw !== "" ? n : raw;
      }
    });
    return obj;
  });

  return { columns, rows };
}

function parseJsonDataset(text) {
  const data = JSON.parse(text);
  const arr = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
  if (arr.length === 0) return { columns: [], rows: [] };

  const columns = Array.from(new Set(arr.flatMap((r) => Object.keys(r ?? {}))));
  const rows = arr.map((r) => {
    const o = {};
    for (const c of columns) {
      const v = r?.[c];
      o[c] =
        v === undefined || v === null
          ? null
          : typeof v === "number" || typeof v === "string"
            ? v
            : String(v);
    }
    return o;
  });

  return { columns, rows };
}

function inferNumericColumns(columns, rows) {
  return columns.filter((c) => {
    let numeric = 0;
    let total = 0;
    for (const r of rows.slice(0, 200)) {
      if (r[c] === null || r[c] === undefined) continue;
      total++;
      if (typeof r[c] === "number") numeric++;
    }
    return total > 0 && numeric / total > 0.7;
  });
}

// Parses a dataset file (CSV, TSV, or JSON) from raw text content.
function parseDataset(text, filename) {
  const lower = filename.toLowerCase();
  let columns = [];
  let rows = [];

  if (lower.endsWith(".json")) {
    ({ columns, rows } = parseJsonDataset(text));
  } else if (lower.endsWith(".tsv")) {
    ({ columns, rows } = parseDelimited(text, "\t"));
  } else {
    ({ columns, rows } = parseDelimited(text, ","));
  }

  const numericColumns = inferNumericColumns(columns, rows);
  return { columns, rows, numericColumns };
}

module.exports = { parseDataset };
