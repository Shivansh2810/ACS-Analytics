import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

function fmt(n) {
  if (Math.abs(n) >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
  return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

export default function Statistics({ column, stats }) {
  const rows = [
    { label: "Mean", value: fmt(stats.mean) },
    { label: "Median", value: fmt(stats.median) },
    { label: "Min", value: fmt(stats.min) },
    { label: "Max", value: fmt(stats.max) },
    { label: "Std. deviation", value: fmt(stats.std) },
    { label: "Sum", value: fmt(stats.sum) },
  ];

  return (
    <Card className="glass border-border/60 p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm font-medium">Descriptive analytics — {column}</div>
        <Badge variant="outline" className="border-border/60">{stats.n.toLocaleString()} values</Badge>
      </div>
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {rows.map((s) => (
          <div key={s.label} className="rounded-lg border border-border/50 bg-background/30 p-3">
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className="mt-1 text-lg font-semibold">{s.value}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
