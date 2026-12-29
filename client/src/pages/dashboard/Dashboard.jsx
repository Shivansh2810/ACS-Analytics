import { useState } from "react";
import { Trash2, LayoutGrid, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { toast } from "sonner";
import {
  useDashboards,
  useActiveDashboard,
  createDashboard,
  deleteDashboard,
  setActiveDashboard,
  renameDashboard,
  addWidget,
  updateWidget,
  removeWidget,
  reorderWidget,
} from "@/services/dashboardService";
import { useActiveDataset } from "@/services/datasetService";
import DashboardHeader from "@/pages/dashboard/DashboardHeader";
import DashboardSidebar from "@/pages/dashboard/DashboardSidebar";
import DashboardGrid from "@/components/dashboard/DashboardGrid";

export default function Dashboard() {
  const { dashboards } = useDashboards();
  const active = useActiveDashboard();
  const dataset = useActiveDataset();
  const [dragType, setDragType] = useState(null);

  const handleCreate = () => {
    createDashboard(`Dashboard ${dashboards.length + 1}`);
    toast.success("Dashboard created");
  };

  const handleCanvasDrop = (e) => {
    e.preventDefault();
    if (!active || !dragType) return;
    addWidget(active.id, dragType);
    toast.success(`${dragType} widget added`);
    setDragType(null);
  };

  return (
    <div className="space-y-4">
      <DashboardHeader
        dashboards={dashboards}
        activeId={active?.id}
        onSelect={setActiveDashboard}
        onCreate={handleCreate}
      />

      {!active ? (
        <Card className="glass p-12 text-center">
          <LayoutGrid className="mx-auto h-10 w-10 text-muted-foreground" />
          <h3 className="mt-3 text-lg font-semibold">No dashboards yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">Create your first dashboard to start building.</p>
          <Button onClick={handleCreate} className="mt-4 gradient-brand text-white border-0">
            <Plus className="mr-1.5 h-4 w-4" /> Create Dashboard
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
          <DashboardSidebar
            onAdd={(type, label) => {
              addWidget(active.id, type);
              toast.success(`${label} added`);
            }}
            onDragStart={setDragType}
            onDragEnd={() => setDragType(null)}
          />

          <div className="space-y-3">
            <Card className="glass p-3 flex items-center gap-2">
              <Input
                value={active.name}
                onChange={(e) => renameDashboard(active.id, e.target.value)}
                className="glass border-border/60 max-w-sm"
              />
              <Badge variant="outline" className="border-border/60">
                {active.widgets.length} widget{active.widgets.length === 1 ? "" : "s"}
              </Badge>
              {dataset ? (
                <Badge className="gradient-brand text-white border-0">Dataset: {dataset.name}</Badge>
              ) : (
                <Badge variant="outline" className="border-amber-500/50 text-amber-500">No active dataset</Badge>
              )}
              <div className="ml-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    deleteDashboard(active.id);
                    toast.success("Dashboard deleted");
                  }}
                  className="border-border/60"
                >
                  <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Delete
                </Button>
              </div>
            </Card>

            <DashboardGrid
              widgets={active.widgets}
              dataset={dataset}
              onDrop={handleCanvasDrop}
              onReorder={(fromId, toId) => reorderWidget(active.id, fromId, toId)}
              onUpdateWidget={(widgetId, patch) => updateWidget(active.id, widgetId, patch)}
              onRemoveWidget={(widgetId) => removeWidget(active.id, widgetId)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
