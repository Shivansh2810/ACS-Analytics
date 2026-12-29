import { Routes, Route } from "react-router-dom";

import Landing from "@/pages/landing/Landing";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import AppLayout from "@/layouts/AppLayout";
import DashboardHome from "@/pages/dashboard/DashboardHome";
import Dashboard from "@/pages/dashboard/Dashboard";
import DatasetPage from "@/pages/datasets/DatasetPage";
import Analytics from "@/pages/analytics/Analytics";
import Assistant from "@/pages/assistant/Assistant";
import Reports from "@/pages/reports/Reports";
import Alerts from "@/pages/alerts/Alerts";
import Team from "@/pages/team/Team";
import Settings from "@/pages/settings/Settings";
import NotFound from "@/pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />

      <Route path="/app" element={<AppLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="dashboards" element={<Dashboard />} />
        <Route path="datasets" element={<DatasetPage />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="assistant" element={<Assistant />} />
        <Route path="reports" element={<Reports />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="team" element={<Team />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
