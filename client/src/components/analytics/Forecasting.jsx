import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Area, AreaChart } from "recharts";

export default function Forecasting({ column, forecastData }) {
  const stepCount = forecastData.filter((d) => d.forecast !== null && d.value === null).length;

  return (
    <Card className="glass border-border/60 p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Predictive analytics — {column} forecast</div>
          <div className="text-xs text-muted-foreground">Linear regression projection</div>
        </div>
        <Badge variant="secondary" className="bg-primary/15 text-primary border-0">+{stepCount} steps</Badge>
      </div>
      <div className="h-80">
        <ResponsiveContainer>
          <AreaChart data={forecastData}>
            <defs>
              <linearGradient id="fc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.62 0.22 305)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="oklch(0.62 0.22 305)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="oklch(1 0 0 / 6%)" vertical={false} />
            <XAxis dataKey="i" tick={{ fill: "oklch(0.7 0.02 270)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "oklch(0.7 0.02 270)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "oklch(0.2 0.03 270)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 8 }} />
            <Line type="monotone" dataKey="value" stroke="oklch(0.65 0.22 285)" strokeWidth={2.5} dot={false} />
            <Area type="monotone" dataKey="forecast" stroke="oklch(0.62 0.22 305)" strokeDasharray="6 4" strokeWidth={2.5} fill="url(#fc)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
