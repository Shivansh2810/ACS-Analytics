import { useState } from "react";
import { LayoutGrid } from "lucide-react";
import WidgetCard from "@/components/dashboard/WidgetCard";

export default function DashboardGrid({ widgets, dataset, onDrop, onReorder, onUpdateWidget, onRemoveWidget }) {
  const [dragWidgetId, setDragWidgetId] = useState(null);

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      className="min-h-[400px] rounded-xl border border-dashed border-border/60 bg-card/20 p-3"
    >
      {widgets.length === 0 ? (
        <div className="grid h-[400px] place-items-center text-center text-sm text-muted-foreground">
          <div>
            <LayoutGrid className="mx-auto h-8 w-8 opacity-60" />
            <div className="mt-2">Drag a widget here from the left palette to begin.</div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-3 auto-rows-[120px]">
          {widgets.map((w) => (
            <div
              key={w.id}
              style={{ gridColumn: `span ${w.w} / span ${w.w}`, gridRow: `span ${w.h} / span ${w.h}` }}
              draggable
              onDragStart={(e) => {
                setDragWidgetId(w.id);
                e.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.stopPropagation();
                if (dragWidgetId && dragWidgetId !== w.id) onReorder(dragWidgetId, w.id);
                setDragWidgetId(null);
              }}
              className="group relative"
            >
              <WidgetCard
                widget={w}
                onChange={(patch) => onUpdateWidget(w.id, patch)}
                onRemove={() => onRemoveWidget(w.id)}
                dataset={dataset}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
