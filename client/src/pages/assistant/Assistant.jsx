import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, Send, User } from "lucide-react";
import { useMemo, useState } from "react";
import { suggestedPrompts } from "@/services/mockData";
import { useActiveDataset, columnValues, describe, pearson } from "@/services/datasetService";
import { ResponsiveContainer, BarChart, Bar, Tooltip, XAxis } from "recharts";
import { askAssistant } from "@/services/api";
function answer(ds, q) {
  if (!ds) {
    return {
      role: "ai",
      text: "Upload a dataset on the Datasets page and I'll analyze it for you."
    };
  }
  const lower = q.toLowerCase();
  const numericCols = ds.numericColumns;
  const matched = numericCols.find(c => lower.includes(c.toLowerCase())) ?? numericCols[0];
  if (!matched) {
    return {
      role: "ai",
      text: `Your dataset "${ds.name}" has ${ds.rows.length} rows and ${ds.columns.length} columns, but no numeric fields were detected.`
    };
  }
  if (/correl|relationship|compare/.test(lower) && numericCols.length >= 2) {
    const a = matched;
    const b = numericCols.find(c => c !== a);
    const r = pearson(columnValues(ds, a), columnValues(ds, b));
    return {
      role: "ai",
      text: `Pearson correlation between ${a} and ${b} is ${r.toFixed(3)} — ${Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.3 ? "moderate" : "weak"} ${r > 0 ? "positive" : "negative"} relationship.`
    };
  }
  if (/top|highest|largest|biggest/.test(lower)) {
    const sorted = [...ds.rows].filter(r => typeof r[matched] === "number").sort((a, b) => Number(b[matched]) - Number(a[matched])).slice(0, 5);
    const labelCol = ds.columns.find(c => !numericCols.includes(c)) ?? ds.columns[0];
    const data = sorted.map((r, i) => ({
      x: String(r[labelCol] ?? `Row ${i + 1}`),
      y: Number(r[matched])
    }));
    return {
      role: "ai",
      text: `Top 5 by ${matched}:`,
      chart: {
        col: matched,
        data
      }
    };
  }
  const s = describe(columnValues(ds, matched));
  const labelCol = ds.columns.find(c => !numericCols.includes(c)) ?? ds.columns[0];
  const head = ds.rows.slice(0, 12).map((r, i) => ({
    x: String(r[labelCol] ?? i + 1),
    y: Number(r[matched]) || 0
  }));
  return {
    role: "ai",
    text: `${matched}: mean ${s.mean.toFixed(2)}, median ${s.median.toFixed(2)}, range ${s.min.toFixed(2)} – ${s.max.toFixed(2)} across ${s.n.toLocaleString()} values.`,
    chart: {
      col: matched,
      data: head
    }
  };
}
export default function Assistant() {
  const ds = useActiveDataset();
  const [messages, setMessages] = useState([{
    role: "ai",
    text: ds ? `Hi! I'm analyzing "${ds.name}" — ${ds.rows.length.toLocaleString()} rows × ${ds.columns.length} columns. Ask me anything.` : "Hi! I'm your AI analyst. Upload a dataset and ask me anything about it."
  }]);
  const [input, setInput] = useState("");
  const prompts = useMemo(() => {
    if (!ds || ds.numericColumns.length === 0) return suggestedPrompts;
    const col = ds.numericColumns[0];
    return [`What's the average ${col}?`, `Show top 5 by ${col}`, ds.numericColumns[1] ? `Correlation between ${col} and ${ds.numericColumns[1]}?` : `Distribution of ${col}`, `Summary of ${col}`];
  }, [ds]);
  const send = text => {
    if (!text.trim()) return;
    const next = [...messages, {
      role: "user",
      text
    }];
    setMessages(next);
    setInput("");
    setTimeout(async () => {
      let reply;
      try {
        reply = await askAssistant({ dataset: ds, question: text });
      } catch {
        reply = answer(ds, text);
      }
      setMessages([...next, reply]);
    }, 350);
  };
  return <div className="flex h-[calc(100vh-7rem)] flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">AI Assistant</h1>
        <p className="text-sm text-muted-foreground">Ask questions in plain English. {ds ? `Active dataset: ${ds.name}` : "No dataset loaded."}</p>
      </div>

      <Card className="glass border-border/60 flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.map((m, i) => <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${m.role === "user" ? "bg-secondary" : "gradient-brand shadow-glow"}`}>
                {m.role === "user" ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4 text-white" />}
              </div>
              <div className={`max-w-2xl rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "glass border border-border/60"}`}>
                <p>{m.text}</p>
                {m.chart && <div className="mt-3 h-40 w-full rounded-lg bg-background/40 p-2">
                    <ResponsiveContainer>
                      <BarChart data={m.chart.data}>
                        <XAxis dataKey="x" tick={{
                    fill: "oklch(0.7 0.02 270)",
                    fontSize: 11
                  }} axisLine={false} tickLine={false} />
                        <Tooltip cursor={{
                    fill: "oklch(1 0 0 / 5%)"
                  }} contentStyle={{
                    background: "oklch(0.2 0.03 270)",
                    border: "1px solid oklch(1 0 0 / 10%)",
                    borderRadius: 8
                  }} />
                        <Bar dataKey="y" radius={[6, 6, 0, 0]} fill="oklch(0.65 0.22 290)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>}
              </div>
            </div>)}
        </div>

        <div className="border-t border-border/60 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {prompts.map(p => <Badge key={p} onClick={() => send(p)} variant="outline" className="cursor-pointer border-border/60 hover:bg-primary/10 hover:text-primary">{p}</Badge>)}
          </div>
          <form onSubmit={e => {
          e.preventDefault();
          send(input);
        }} className="flex gap-2">
            <Input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask anything about your data…" className="glass border-border/60" />
            <Button type="submit" className="gradient-brand text-white shadow-glow"><Send className="h-4 w-4" /></Button>
          </form>
        </div>
      </Card>
    </div>;
}
