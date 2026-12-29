import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Switch } from "@/components/ui/Switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/Dialog";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { Bell, Plus, AlertTriangle, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { alerts as seed } from "@/services/mockData";
import { listAlertsRemote, createAlertRemote, updateAlertRemote, deleteAlertRemote } from "@/services/api";
export default function Alerts() {
  const [items, setItems] = useState(seed);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    metric: "Revenue",
    op: "<",
    value: ""
  });

  useEffect(() => {
    listAlertsRemote()
      .then(data => setItems(data))
      .catch(() => toast.error("Couldn't load alerts from the server, showing sample data"));
  }, []);

  const toggle = async (id, name, on) => {
    const nextStatus = on ? "active" : "paused";
    setItems(x => x.map(a => a._id === id ? { ...a, status: nextStatus } : a));
    try {
      await updateAlertRemote(id, { status: nextStatus });
      toast.success(`${name} ${on ? "enabled" : "paused"}`);
    } catch {
      toast.error(`Couldn't update "${name}" on the server`);
    }
  };
  const create = async () => {
    if (!form.name.trim() || !form.value.trim()) {
      toast.error("Name and threshold required");
      return;
    }
    const payload = {
      name: form.name,
      metric: form.metric,
      condition: `${form.op} ${form.value}`,
      status: "active",
      triggered: 0
    };
    try {
      const saved = await createAlertRemote(payload);
      setItems(x => [saved, ...x]);
      toast.success(`Alert "${form.name}" created`);
      setForm({
        name: "",
        metric: "Revenue",
        op: "<",
        value: ""
      });
      setOpen(false);
    } catch {
      toast.error(`Couldn't save "${form.name}" to the server`);
    }
  };
  const remove = async (id, name) => {
    setItems(x => x.filter(y => y._id !== id));
    try {
      await deleteAlertRemote(id);
      toast.success(`Deleted ${name}`);
    } catch {
      toast.error(`Couldn't delete "${name}" on the server`);
    }
  };
  return <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Alerts</h1>
          <p className="text-sm text-muted-foreground">Be notified when KPIs change or anomalies are detected.</p>
        </div>
        <Button className="gradient-brand text-white shadow-glow" onClick={() => setOpen(true)}>
          <Plus className="mr-1.5 h-4 w-4" /> New alert
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[{
        label: "Active alerts",
        value: String(items.filter(a => a.status === "active").length)
      }, {
        label: "Triggered today",
        value: String(items.reduce((s, a) => s + a.triggered, 0))
      }, {
        label: "Avg response",
        value: "4m"
      }, {
        label: "Anomalies (7d)",
        value: "8"
      }].map(s => <Card key={s.label} className="glass border-border/60 p-5">
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className="mt-1 text-2xl font-semibold">{s.value}</div>
          </Card>)}
      </div>

      <Card className="glass border-border/60 p-6">
        <div className="mb-4 flex items-center gap-2">
          <Bell className="h-4 w-4 text-primary" />
          <div className="text-sm font-medium">Configured alerts</div>
        </div>
        <div className="space-y-3">
          {items.map(a => <div key={a._id || a.name} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/50 bg-background/30 p-4">
              <div className="flex items-center gap-3">
                <div className={`grid h-9 w-9 place-items-center rounded-lg ${a.triggered > 0 ? "bg-[var(--color-warning)]/15 text-[var(--color-warning)]" : "bg-primary/15 text-primary"}`}>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-medium">{a.name}</div>
                  <div className="text-xs text-muted-foreground">{a.metric} {a.condition}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {a.triggered > 0 && <Badge variant="secondary" className="bg-[var(--color-warning)]/15 text-[var(--color-warning)] border-0">{a.triggered} triggered</Badge>}
                <Badge variant="outline" className="border-border/60">{a.status}</Badge>
                <Switch checked={a.status === "active"} onCheckedChange={v => toggle(a._id, a.name, v)} />
                <Button size="sm" variant="ghost" onClick={() => remove(a._id, a.name)}>
                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                </Button>
              </div>
            </div>)}
        </div>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="glass-strong border-border/60">
          <DialogHeader><DialogTitle>New alert</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Alert name</Label>
              <Input value={form.name} onChange={e => setForm({
              ...form,
              name: e.target.value
            })} placeholder="Revenue drop" className="glass border-border/60" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1.5">
                <Label className="text-xs">Metric</Label>
                <Select value={form.metric} onValueChange={v => setForm({
                ...form,
                metric: v
              })}>
                  <SelectTrigger className="glass border-border/60"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Revenue", "Profit", "Churn", "Conversion", "Error rate"].map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Condition</Label>
                <Select value={form.op} onValueChange={v => setForm({
                ...form,
                op: v
              })}>
                  <SelectTrigger className="glass border-border/60"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["<", ">", "=", "≠"].map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Threshold</Label>
                <Input value={form.value} onChange={e => setForm({
                ...form,
                value: e.target.value
              })} placeholder="$8,000" className="glass border-border/60" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="glass border-border/60" onClick={() => setOpen(false)}>Cancel</Button>
            <Button className="gradient-brand text-white" onClick={create}>Create alert</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}
