import {
  useDashboards,
  useActiveDashboard,
  createDashboard,
  renameDashboard,
  deleteDashboard,
  setActiveDashboard,
  addWidget,
  updateWidget,
  removeWidget,
  reorderWidget,
} from "@/services/dashboardService";

export function useDashboard() {
  const { dashboards } = useDashboards();
  const active = useActiveDashboard();

  return {
    dashboards,
    active,
    createDashboard,
    renameDashboard,
    deleteDashboard,
    setActiveDashboard,
    addWidget,
    updateWidget,
    removeWidget,
    reorderWidget,
  };
}

export default useDashboard;
