import { GripVertical, Settings2, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { WidgetRenderer } from "@/components/dashboard/WidgetRenderer";

function Field({ label, children }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

export default function WidgetCard({ widget, onChange, onRemove, dataset }) {
  return (
    <Card className="glass h-full flex flex-col overflow-hidden">
      <div className="flex items-center gap-1 border-b border-border/60 px-2 py-1.5">
        <GripVertical className="h-3.5 w-3.5 text-muted-foreground cursor-grab" />
        <Input
          value={widget.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="h-6 border-0 bg-transparent px-1 text-sm font-medium focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <div className="ml-auto flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6"><Settings2 className="h-3.5 w-3.5" /></Button>
            </PopoverTrigger>
            <PopoverContent className="w-72 glass-strong" align="end">
              <div className="space-y-3">
                <div className="text-sm font-medium">Configure {widget.type}</div>
                {widget.type !== "table" && widget.type !== "kpi" && (
                  <Field label="Dimension (group by)">
                    <Select value={widget.dimension} onValueChange={(v) => onChange({ dimension: v })}>
                      <SelectTrigger className="h-8"><SelectValue placeholder="Select column" /></SelectTrigger>
                      <SelectContent>
                        {dataset?.columns.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                )}
                {widget.type !== "table" && (
                  <Field label="Measure (numeric)">
                    <Select value={widget.measure} onValueChange={(v) => onChange({ measure: v })}>
                      <SelectTrigger className="h-8"><SelectValue placeholder="Select column" /></SelectTrigger>
                      <SelectContent>
                        {(dataset?.numericColumns ?? []).map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                )}
                {widget.type !== "table" && (
                  <Field label="Aggregation">
                    <Select value={widget.agg} onValueChange={(v) => onChange({ agg: v })}>
                      <SelectTrigger className="h-8"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["sum", "avg", "min", "max", "count"].map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                )}
                <Field label="Limit">
                  <Input type="number" min={1} max={100} value={widget.limit ?? 10} onChange={(e) => onChange({ limit: Number(e.target.value) || 10 })} className="h-8" />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Width (1–12)">
                    <Input type="number" min={1} max={12} value={widget.w} onChange={(e) => onChange({ w: Math.max(1, Math.min(12, Number(e.target.value) || 1)) })} className="h-8" />
                  </Field>
                  <Field label="Height (1–6)">
                    <Input type="number" min={1} max={6} value={widget.h} onChange={(e) => onChange({ h: Math.max(1, Math.min(6, Number(e.target.value) || 1)) })} className="h-8" />
                  </Field>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={onRemove}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
      <div className="flex-1 min-h-0 p-2">
        <WidgetRenderer widget={widget} dataset={dataset} />
      </div>
    </Card>
  );
}
