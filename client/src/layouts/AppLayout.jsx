import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/Sidebar";
import { Sidebar } from "@/components/common/Sidebar";
import Header from "@/components/common/Header";

export default function AppLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <Header />
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
