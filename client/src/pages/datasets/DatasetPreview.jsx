import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/Dialog";

export default function DatasetPreview({ dataset, onClose }) {
  return (
    <Dialog open={!!dataset} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-4xl glass-strong border-border/60">
        <DialogHeader>
          <DialogTitle>{dataset?.name}</DialogTitle>
        </DialogHeader>
        {dataset && (
          <div className="overflow-auto max-h-[60vh]">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-background/80 backdrop-blur">
                <tr>
                  {dataset.columns.map((c) => (
                    <th key={c} className="border-b border-border/50 px-2 py-2 text-left font-medium">
                      {c}
                      {dataset.numericColumns.includes(c) && <span className="ml-1 text-[10px] text-primary">#</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataset.rows.slice(0, 100).map((r, i) => (
                  <tr key={i} className="border-b border-border/30">
                    {dataset.columns.map((c) => (
                      <td key={c} className="px-2 py-1.5 text-muted-foreground">
                        {r[c] === null ? <span className="opacity-40">—</span> : String(r[c])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 text-xs text-muted-foreground">
              Showing {Math.min(100, dataset.rows.length)} of {dataset.rows.length.toLocaleString()} rows
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
