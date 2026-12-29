import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Upload, FileSpreadsheet, FileJson } from "lucide-react";

export default function UploadDataset({ onFiles, onBrowse }) {
  const [dragOver, setDragOver] = useState(false);

  return (
    <Card
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        onFiles(e.dataTransfer.files);
      }}
      onClick={onBrowse}
      className={`glass-strong cursor-pointer border-dashed border-2 p-10 text-center transition-colors ${dragOver ? "border-primary bg-primary/5" : "border-border/60"}`}
    >
      <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl gradient-brand shadow-glow">
        <Upload className="h-5 w-5 text-white" />
      </div>
      <h3 className="text-lg font-semibold">Drop CSV, JSON, or TSV files here</h3>
      <p className="mt-1 text-sm text-muted-foreground">Files are parsed server-side by the Express API (with in-browser fallback). AI infers schema and powers analytics automatically.</p>
      <div className="mt-4 flex justify-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><FileSpreadsheet className="h-3.5 w-3.5" /> CSV</span>
        <span className="flex items-center gap-1"><FileSpreadsheet className="h-3.5 w-3.5" /> TSV</span>
        <span className="flex items-center gap-1"><FileJson className="h-3.5 w-3.5" /> JSON</span>
      </div>
    </Card>
  );
}
