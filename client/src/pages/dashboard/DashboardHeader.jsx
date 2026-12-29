import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";

export default function DashboardHeader({ dashboards, activeId, onSelect, onCreate }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard Builder</h1>
        <p className="text-sm text-muted-foreground">Drag widgets onto the canvas and configure them from your dataset fields.</p>
      </div>
      <div className="flex items-center gap-2">
        {dashboards.length > 0 && activeId && (
          <Select value={activeId} onValueChange={onSelect}>
            <SelectTrigger className="w-56 glass border-border/60"><SelectValue /></SelectTrigger>
            <SelectContent>
              {dashboards.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
            </SelectContent>
          </Select>
        )}
        <Button onClick={onCreate} className="gradient-brand text-white border-0">
          <Plus className="mr-1.5 h-4 w-4" /> New Dashboard
        </Button>
      </div>
    </div>
  );
}
