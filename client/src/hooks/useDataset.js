import { useDatasets, useActiveDataset, setActive, removeDataset, ingestFileSmart } from "@/services/datasetService";

export function useDataset() {
  const { datasets, activeId } = useDatasets();
  const active = useActiveDataset();

  return {
    datasets,
    activeId,
    active,
    setActive,
    removeDataset,
    uploadDataset: ingestFileSmart,
  };
}

export default useDataset;
