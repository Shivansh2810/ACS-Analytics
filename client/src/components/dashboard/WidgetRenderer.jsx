import { useMemo } from "react";
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { describe } from "@/services/datasetService";
import { aggregate } from "@/utils/aggregation";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
const COLORS = ["var(--primary)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--accent)"];
export function WidgetRenderer({
  widget,
  dataset
}) {
  const kpiValue = useMemo(() => {
    if (!dataset || widget.type !== "kpi" || !widget.measure) return null;
    const vals = [];
    for (const r of dataset.rows) {
      const x = r[widget.measure];
      if (typeof x === "number") vals.push(x);
    }
    if (vals.length === 0) return null;
    const d = describe(vals);
    switch (widget.agg) {
      case "avg":
        return d.mean;
      case "min":
        return d.min;
      case "max":
        return d.max;
      case "count":
        return d.n;
      default:
        return d.sum;
    }
  }, [dataset, widget.type, widget.measure, widget.agg]);
  const data = useMemo(() => {
    if (!dataset) return [];
    if (widget.type === "kpi" || widget.type === "table") return [];
    return aggregate(dataset, widget);
  }, [dataset, widget]);
  if (!dataset) return <Empty msg="No active dataset. Upload one in Datasets." />;
  if (widget.type === "kpi") {
    if (kpiValue === null) return <Empty msg="Pick a numeric measure" />;
    return <div className="flex h-full flex-col justify-center">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">
          {widget.agg ?? "sum"} of {widget.measure}
        </div>
        <div className="mt-1 text-3xl font-semibold tabular-nums">
          {typeof kpiValue === "number" ? kpiValue.toLocaleString(undefined, {
          maximumFractionDigits: 2
        }) : kpiValue}
        </div>
      </div>;
  }
  if (widget.type === "table") {
    const cols = dataset.columns.slice(0, 5);
    const rows = dataset.rows.slice(0, widget.limit ?? 10);
    return <div className="h-full overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>{cols.map(c => <TableHead key={c}>{c}</TableHead>)}</TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r, i) => <TableRow key={i}>
                {cols.map(c => <TableCell key={c} className="text-xs">{String(r[c] ?? "")}</TableCell>)}
              </TableRow>)}
          </TableBody>
        </Table>
      </div>;
  }
  if (data.length === 0) return <Empty msg="Configure dimension & measure" />;
  return <ResponsiveContainer width="100%" height="100%">
      {widget.type === "bar" ? <BarChart data={data}>
          <XAxis dataKey="name" tick={{
        fontSize: 11
      }} stroke="var(--muted-foreground)" />
          <YAxis tick={{
        fontSize: 11
      }} stroke="var(--muted-foreground)" />
          <Tooltip contentStyle={{
        background: "var(--popover)",
        border: "1px solid var(--border)",
        borderRadius: 8
      }} />
          <Bar dataKey="value" fill="var(--primary)" radius={[6, 6, 0, 0]} />
        </BarChart> : widget.type === "line" ? <LineChart data={data}>
          <XAxis dataKey="name" tick={{
        fontSize: 11
      }} stroke="var(--muted-foreground)" />
          <YAxis tick={{
        fontSize: 11
      }} stroke="var(--muted-foreground)" />
          <Tooltip contentStyle={{
        background: "var(--popover)",
        border: "1px solid var(--border)",
        borderRadius: 8
      }} />
          <Line type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={2} dot={false} />
        </LineChart> : widget.type === "area" ? <AreaChart data={data}>
          <XAxis dataKey="name" tick={{
        fontSize: 11
      }} stroke="var(--muted-foreground)" />
          <YAxis tick={{
        fontSize: 11
      }} stroke="var(--muted-foreground)" />
          <Tooltip contentStyle={{
        background: "var(--popover)",
        border: "1px solid var(--border)",
        borderRadius: 8
      }} />
          <Area type="monotone" dataKey="value" stroke="var(--primary)" fill="color-mix(in oklch, var(--primary) 25%, transparent)" />
        </AreaChart> : <PieChart>
          <Tooltip contentStyle={{
        background: "var(--popover)",
        border: "1px solid var(--border)",
        borderRadius: 8
      }} />
          <Pie data={data} dataKey="value" nameKey="name" outerRadius="80%" innerRadius="45%">
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
        </PieChart>}
    </ResponsiveContainer>;
}
function Empty({
  msg
}) {
  return <div className="flex h-full items-center justify-center text-xs text-muted-foreground">{msg}</div>;
}
