import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/Dialog";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { FileText, Download, Sparkles, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { reports as seed } from "@/services/mockData";
import { useActiveDataset, describe, columnValues } from "@/services/datasetService";
import { listReportsRemote, createReportRemote, deleteReportRemote } from "@/services/api";
export default function Reports() {
  const ds = useActiveDataset();
  const [items, setItems] = useState(seed);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    listReportsRemote()
      .then(data => setItems(data))
      .catch(() => toast.error("Couldn't load reports from the server, showing sample data"));
  }, []);
  const download = (r, fmt) => {
    const content = `${r.name}\nGenerated ${new Date().toLocaleString()}\nFormat: ${fmt}\n\n${ds ? `Dataset: ${ds.name} (${ds.rows.length} rows)` : "No dataset"}`;
    const blob = new Blob([content], {
      type: "text/plain"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${r.name}.${fmt.toLowerCase()}`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${r.name}.${fmt.toLowerCase()}`);
  };
  const summarize = () => {
    if (!ds) {
      toast.error("Upload a dataset first");
      return;
    }
    const col = ds.numericColumns[0];
    const s = col ? describe(columnValues(ds, col)) : null;
    const text = s ? `AI summary: ${ds.name} — ${ds.rows.length.toLocaleString()} rows. Focus metric "${col}": mean ${s.mean.toFixed(2)}, range ${s.min.toFixed(2)}–${s.max.toFixed(2)}.` : `AI summary: ${ds.name} — ${ds.rows.length.toLocaleString()} rows, no numeric fields.`;
    toast.success("AI summary ready", {
      description: text,
      duration: 8000
    });
  };
  const create = async () => {
    if (!name.trim()) {
      toast.error("Report name is required");
      return;
    }
    const payload = {
      name,
      type: "PDF",
      updated: "just now",
      author: "You"
    };
    try {
      const saved = await createReportRemote(payload);
      setItems(x => [saved, ...x]);
      toast.success(`Created "${name}"`);
      setName("");
      setDesc("");
      setOpen(false);
    } catch {
      toast.error(`Couldn't save "${name}" to the server`);
    }
  };
  const remove = async (id, itemName) => {
    setItems(x => x.filter(y => y._id !== id));
    try {
      await deleteReportRemote(id);
      toast.success(`Deleted ${itemName}`);
    } catch {
      toast.error(`Couldn't delete "${itemName}" on the server`);
    }
  };
  return <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
          <p className="text-sm text-muted-foreground">Generate, share, and export AI-summarized reports.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="glass border-border/60" onClick={summarize}>
            <Sparkles className="mr-1.5 h-4 w-4 text-primary" /> AI summary
          </Button>
          <Button className="gradient-brand text-white shadow-glow" onClick={() => setOpen(true)}>
            <Plus className="mr-1.5 h-4 w-4" /> New report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(r => <Card key={r._id || r.name} className="glass border-border/60 p-5 hover:shadow-glow transition-all">
            <div className="flex items-start justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div className="flex items-center gap-1">
                <Badge variant="outline" className="border-border/60">{r.type}</Badge>
                <Button size="sm" variant="ghost" onClick={() => remove(r._id, r.name)}>
                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                </Button>
              </div>
            </div>
            <h3 className="mt-4 text-base font-semibold">{r.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">By {r.author} · {r.updated}</p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline" className="glass border-border/60 flex-1" onClick={() => download(r, "PDF")}>
                <Download className="mr-1 h-3.5 w-3.5" /> PDF
              </Button>
              <Button size="sm" variant="outline" className="glass border-border/60 flex-1" onClick={() => download(r, "XLSX")}>Excel</Button>
              <Button size="sm" variant="outline" className="glass border-border/60 flex-1" onClick={() => download(r, "CSV")}>CSV</Button>
            </div>
          </Card>)}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="glass-strong border-border/60">
          <DialogHeader><DialogTitle>New report</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Report name</Label>
              <Input value={name} onChange={e => setName(e.target.value)} placeholder="Q1 Executive Summary" className="glass border-border/60" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Description</Label>
              <Textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="What should this report cover?" className="glass border-border/60" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="glass border-border/60" onClick={() => setOpen(false)}>Cancel</Button>
            <Button className="gradient-brand text-white" onClick={create}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}
