import { Card } from "@/components/ui/Card";

function regressionCoefficients(values) {
  const n = values.length;
  if (n < 2) return { slope: 0, intercept: values[0] ?? 0 };
  const xs = Array.from({ length: n }, (_, i) => i);
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = values.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (values[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  const slope = den === 0 ? 0 : num / den;
  return { slope, intercept: my - slope * mx };
}

export default function Regression({ column, values }) {
  const { slope, intercept } = regressionCoefficients(values);
  const trend = slope > 0 ? "upward" : slope < 0 ? "downward" : "flat";

  return (
    <Card className="glass border-border/60 p-4 text-sm">
      <span className="text-muted-foreground">Regression model for </span>
      <span className="font-medium">{column}</span>
      <span className="text-muted-foreground">: </span>
      <code className="rounded bg-background/50 px-1.5 py-0.5 text-xs">
        y = {slope.toFixed(3)}x + {intercept.toFixed(3)}
      </code>
      <span className="text-muted-foreground"> — trending {trend}.</span>
    </Card>
  );
}
