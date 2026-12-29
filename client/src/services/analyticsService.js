import { analyzeDataset as apiAnalyze, forecastSeries as apiForecast } from "@/services/api";
import { describe } from "@/utils/statistics";
import { pearson } from "@/utils/correlation";
import { linearForecast } from "@/utils/forecasting";
import { columnValues } from "@/utils/aggregation";

// Descriptive stats + correlation matrix. Tries the Express backend first,
// falls back to the local utils/ implementations (used by the Analytics
// page by default) so results are identical either way.
export async function analyzeDataset(dataset) {
  try {
    return await apiAnalyze(dataset.rows, dataset.numericColumns);
  } catch {
    const stats = {};
    for (const col of dataset.numericColumns) stats[col] = describe(columnValues(dataset, col));
    const matrix = {};
    for (const a of dataset.numericColumns) {
      matrix[a] = {};
      for (const b of dataset.numericColumns) {
        matrix[a][b] = a === b ? 1 : pearson(columnValues(dataset, a), columnValues(dataset, b));
      }
    }
    return { stats, correlations: matrix };
  }
}

// Linear regression forecast. Tries the backend first, falls back to the
// local OLS implementation.
export async function forecastColumn(dataset, column, steps = 6) {
  const values = columnValues(dataset, column);
  try {
    const { forecast } = await apiForecast(values, steps);
    return forecast;
  } catch {
    return linearForecast(values, steps);
  }
}
