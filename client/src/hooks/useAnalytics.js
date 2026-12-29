import { useMemo } from "react";
import { useActiveDataset } from "@/services/datasetService";
import { describe } from "@/utils/statistics";
import { pearson } from "@/utils/correlation";
import { linearForecast } from "@/utils/forecasting";
import { columnValues } from "@/utils/aggregation";


export function useAnalytics(focusColumn) {
  const dataset = useActiveDataset();
  const numericColumns = dataset?.numericColumns ?? [];
  const column = focusColumn && numericColumns.includes(focusColumn) ? focusColumn : numericColumns[0];

  const values = useMemo(
    () => (dataset && column ? columnValues(dataset, column).slice(0, 200) : []),
    [dataset, column],
  );

  const stats = useMemo(() => (values.length ? describe(values) : null), [values]);

  const forecastData = useMemo(() => {
    if (!values.length) return [];
    const fc = linearForecast(values, Math.max(3, Math.round(values.length * 0.15)));
    const base = values.map((v, i) => ({ i: i + 1, value: v, forecast: null }));
    const last = values[values.length - 1] ?? 0;
    const ext = fc.map((v, i) => ({ i: values.length + i + 1, value: null, forecast: v }));
    if (ext.length) ext.unshift({ i: values.length, value: last, forecast: last });
    return [...base, ...ext];
  }, [values]);

  const correlation = useMemo(() => {
    if (!dataset) return { cols: [], matrix: [] };
    const cols = numericColumns.slice(0, 6);
    const colData = cols.map((c) => columnValues(dataset, c));
    return {
      cols,
      matrix: cols.map((_, i) => cols.map((__, j) => (i === j ? 1 : pearson(colData[i], colData[j])))),
    };
  }, [dataset, numericColumns]);

  return { dataset, numericColumns, column, values, stats, forecastData, correlation };
}

export default useAnalytics;
