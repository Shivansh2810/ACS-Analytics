import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

function colorFor(v) {
  const t = Math.min(Math.max((v + 1) / 2, 0), 1);
  return `oklch(${0.3 + 0.45 * t} ${0.05 + 0.2 * t} ${290 - 20 * t})`;
}

export default function CorrelationMatrix({ cols, matrix }) {
  if (cols.length < 2) return null;

  return (
    <Card className="glass border-border/60 p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm font-medium">Correlation heatmap</div>
        <Badge variant="outline" className="border-border/60">Pearson</Badge>
      </div>
      <div className="overflow-x-auto">
        <div className="inline-grid gap-0.5" style={{ gridTemplateColumns: `auto repeat(${cols.length}, minmax(80px, 1fr))` }}>
          <div />
          {cols.map((f) => (
            <div key={`h-${f}`} className="px-2 py-1 text-xs text-muted-foreground text-center truncate">{f}</div>
          ))}
          {cols.flatMap((rowF, i) => [
            <div key={`l-${rowF}`} className="px-2 py-1 text-xs text-muted-foreground truncate">{rowF}</div>,
            ...cols.map((_, j) => {
              const v = matrix[i][j];
              return (
                <div
                  key={`c-${i}-${j}`}
                  className="grid place-items-center rounded text-[11px] font-medium text-white/90"
                  style={{ background: colorFor(v), height: 44 }}
                >
                  {v.toFixed(2)}
                </div>
              );
            }),
          ])}
        </div>
      </div>
    </Card>
  );
}
