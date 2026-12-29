import { BarChart3, LineChart as LineIcon, AreaChart as AreaIcon, PieChart as PieIcon, Hash, Table as TableIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

export const WIDGET_PALETTE = [
  { type: "kpi", label: "KPI", icon: Hash },
  { type: "bar", label: "Bar", icon: BarChart3 },
  { type: "line", label: "Line", icon: LineIcon },
  { type: "area", label: "Area", icon: AreaIcon },
  { type: "pie", label: "Pie", icon: PieIcon },
  { type: "table", label: "Table", icon: TableIcon },
];

export default function DashboardPalette({ onAdd, onDragStart, onDragEnd }) {
  return (
    <Card className="glass p-3 h-fit lg:sticky lg:top-20">
      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2 px-1">Widgets</div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        {WIDGET_PALETTE.map((p) => (
          <button
            key={p.type}
            draggable
            onDragStart={() => onDragStart?.(p.type)}
            onDragEnd={() => onDragEnd?.()}
            onClick={() => onAdd?.(p.type, p.label)}
            className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/50 px-2.5 py-2 text-sm hover:border-primary/50 hover:bg-primary/5 transition cursor-grab active:cursor-grabbing"
          >
            <p.icon className="h-4 w-4 text-primary" />
            <span>{p.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 border-t border-border/60 pt-3 px-1 text-[11px] text-muted-foreground">
        Drag onto the canvas or click to add. Drag widgets by their handle to reorder.
      </div>
    </Card>
  );
}
