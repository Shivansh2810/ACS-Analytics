import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ArrowUpRight } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area } from "recharts";
import { miniSpark } from "@/services/mockData";

const SPARK_COLOR = "oklch(0.65 0.22 285)";

export default function DashboardCard({ label, value, change, icon: Icon, seed }) {
  return (
    <Card className="glass border-border/60 p-5 transition-all hover:shadow-glow">
      <div className="flex items-center justify-between">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
          <Icon className="h-4 w-4" />
        </div>
        <Badge variant="secondary" className="bg-[var(--color-success)]/15 text-[var(--color-success)] border-0">
          <ArrowUpRight className="mr-0.5 h-3 w-3" />{change}
        </Badge>
      </div>
      <div className="mt-4 text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
      <div className="mt-3 h-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={miniSpark(seed)}>
            <defs>
              <linearGradient id={`spark-${seed}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={SPARK_COLOR} stopOpacity={0.5} />
                <stop offset="100%" stopColor={SPARK_COLOR} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="y" stroke={SPARK_COLOR} strokeWidth={2} fill={`url(#spark-${seed})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
