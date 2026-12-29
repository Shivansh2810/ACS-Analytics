import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { useState } from "react";
import { Upload } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";
import Statistics from "@/components/analytics/Statistics";
import Forecasting from "@/components/analytics/Forecasting";
import Regression from "@/components/analytics/Regression";
import CorrelationMatrix from "@/components/analytics/CorrelationMatrix";

export default function Analytics() {
  const [focusCol, setFocusCol] = useState(null);
  const { dataset: ds, numericColumns, column: active, values, stats, forecastData, correlation } = useAnalytics(focusCol);

  if (!ds) {
    return (
      <Card className="glass border-border/60 p-10 text-center">
        <h2 className="text-lg font-semibold">No dataset selected</h2>
        <p className="mt-2 text-sm text-muted-foreground">Upload a dataset to unlock descriptive, predictive, and correlation analytics.</p>
        <Link to="/app/datasets" className="mt-4 inline-flex">
          <Button className="gradient-brand text-white shadow-glow"><Upload className="mr-1.5 h-4 w-4" /> Upload dataset</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Descriptive, predictive, and correlation analytics on <span className="text-foreground font-medium">{ds.name}</span>.
          </p>
        </div>
        {numericColumns.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Focus metric</span>
            <Select value={active ?? undefined} onValueChange={setFocusCol}>
              <SelectTrigger className="glass border-border/60 w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                {numericColumns.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {!active && (
        <Card className="glass border-border/60 p-6 text-sm text-muted-foreground">
          No numeric columns detected in this dataset.
        </Card>
      )}

      {active && stats && (
        <>
          <Statistics column={active} stats={stats} />
          <Regression column={active} values={values} />
          <Forecasting column={active} forecastData={forecastData} />
        </>
      )}

      <CorrelationMatrix cols={correlation.cols} matrix={correlation.matrix} />
    </div>
  );
}
