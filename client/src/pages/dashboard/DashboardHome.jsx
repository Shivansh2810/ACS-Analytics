import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ResponsiveContainer, AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { DollarSign, Users, TrendingUp, Percent, Sparkles } from "lucide-react";
import { revenueTrend, salesByCategory, customerSegments, aiInsights, miniSpark } from "@/services/mockData";
import { useActiveDataset, describe, columnValues } from "@/services/datasetService";
import { toast } from "sonner";
import DashboardCard from "@/components/dashboard/DashboardCard";
const CHART_COLORS = ["oklch(0.65 0.22 285)", "oklch(0.62 0.22 305)", "oklch(0.72 0.18 200)", "oklch(0.78 0.17 75)"];
const kpis = [{
  label: "Revenue",
  value: "$1,242,800",
  change: "+15.2%",
  icon: DollarSign,
  positive: true,
  seed: 1
}, {
  label: "Profit",
  value: "$418,200",
  change: "+12.4%",
  icon: TrendingUp,
  positive: true,
  seed: 2
}, {
  label: "Customers",
  value: "8,412",
  change: "+9.4%",
  icon: Users,
  positive: true,
  seed: 3
}, {
  label: "Growth Rate",
  value: "24.6%",
  change: "+3.1%",
  icon: Percent,
  positive: true,
  seed: 4
}];
export default function DashboardHome() {
  const ds = useActiveDataset();
  const exportData = () => {
    const rows = ds ? ds.rows : revenueTrend;
    const cols = ds ? ds.columns : Object.keys(revenueTrend[0]);
    const csv = [cols.join(","), ...rows.map(r => cols.map(c => JSON.stringify(r[c] ?? "")).join(","))].join("\n");
    const blob = new Blob([csv], {
      type: "text/csv"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ds?.name ?? "dashboard"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported dashboard data");
  };
  const generate = () => {
    if (!ds) {
      toast.message("No dataset active", {
        description: "Showing sample insights. Upload data for live AI insights."
      });
      return;
    }
    const col = ds.numericColumns[0];
    if (!col) {
      toast.error("No numeric columns to analyze");
      return;
    }
    const s = describe(columnValues(ds, col));
    toast.success(`Insight: ${col}`, {
      description: `Mean ${s.mean.toFixed(2)} · range ${s.min.toFixed(2)}–${s.max.toFixed(2)} (${s.n.toLocaleString()} values)`,
      duration: 8000
    });
  };
  return <div className="space-y-6">
      {ds && <Card className="glass border-border/60 p-3 flex items-center justify-between text-sm">
          <div className="text-muted-foreground">
            Active dataset: <span className="text-foreground font-medium">{ds.name}</span> · {ds.rows.length.toLocaleString()} rows · {ds.columns.length} columns
          </div>
          <Link to="/app/analytics" className="text-primary hover:underline text-xs">Open analytics →</Link>
        </Card>}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Executive overview</h1>
          <p className="text-sm text-muted-foreground">Last 30 days · Updated 2 minutes ago</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="glass border-border/60" onClick={exportData}>Export</Button>
          <Button className="gradient-brand text-white shadow-glow" onClick={generate}>
            <Sparkles className="mr-1.5 h-4 w-4" /> Generate insights
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(k => <DashboardCard key={k.label} label={k.label} value={k.value} change={k.change} icon={k.icon} seed={k.seed} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass border-border/60 p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Revenue & profit trend</div>
              <div className="text-xs text-muted-foreground">Monthly · with target</div>
            </div>
            <Badge variant="secondary" className="bg-primary/15 text-primary border-0">12M</Badge>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={revenueTrend}>
                <CartesianGrid stroke="oklch(1 0 0 / 6%)" vertical={false} />
                <XAxis dataKey="month" tick={{
                fill: "oklch(0.7 0.02 270)",
                fontSize: 12
              }} axisLine={false} tickLine={false} />
                <YAxis tick={{
                fill: "oklch(0.7 0.02 270)",
                fontSize: 12
              }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{
                background: "oklch(0.2 0.03 270)",
                border: "1px solid oklch(1 0 0 / 10%)",
                borderRadius: 8
              }} />
                <Legend wrapperStyle={{
                fontSize: 12
              }} />
                <Line type="monotone" dataKey="revenue" stroke={CHART_COLORS[0]} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="profit" stroke={CHART_COLORS[1]} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="target" stroke={CHART_COLORS[3]} strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="glass border-border/60 p-6">
          <div className="mb-4 text-sm font-medium">Customer segments</div>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Tooltip contentStyle={{
                background: "oklch(0.2 0.03 270)",
                border: "1px solid oklch(1 0 0 / 10%)",
                borderRadius: 8
              }} />
                <Pie data={customerSegments} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {customerSegments.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                </Pie>
                <Legend wrapperStyle={{
                fontSize: 12
              }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass border-border/60 p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm font-medium">Sales by category</div>
            <Badge variant="outline" className="border-border/60">YTD</Badge>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={salesByCategory}>
                <CartesianGrid stroke="oklch(1 0 0 / 6%)" vertical={false} />
                <XAxis dataKey="category" tick={{
                fill: "oklch(0.7 0.02 270)",
                fontSize: 12
              }} axisLine={false} tickLine={false} />
                <YAxis tick={{
                fill: "oklch(0.7 0.02 270)",
                fontSize: 12
              }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{
                fill: "oklch(1 0 0 / 5%)"
              }} contentStyle={{
                background: "oklch(0.2 0.03 270)",
                border: "1px solid oklch(1 0 0 / 10%)",
                borderRadius: 8
              }} />
                <Bar dataKey="sales" radius={[8, 8, 0, 0]} fill={CHART_COLORS[0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="glass border-border/60 p-6">
          <div className="mb-4 flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-md gradient-brand"><Sparkles className="h-3.5 w-3.5 text-white" /></div>
            <div className="text-sm font-medium">AI insights</div>
          </div>
          <div className="space-y-3">
            {aiInsights.map(i => <div key={i.title} className="rounded-lg border border-border/50 bg-background/30 p-3">
                <div className="mb-1 flex items-center justify-between">
                  <div className="text-sm font-medium">{i.title}</div>
                  <Badge variant="secondary" className="text-[10px] bg-primary/15 text-primary border-0">{i.tag}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{i.body}</p>
              </div>)}
          </div>
        </Card>
      </div>
    </div>;
}
