import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Database, BarChart3, Sparkles, FileText, Bell, Users, Settings, LogOut, LayoutGrid } from "lucide-react";
import { Sidebar as UiSidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar } from "@/components/ui/Sidebar";
const items = [{
  title: "Dashboard",
  url: "/app",
  icon: LayoutDashboard,
  exact: true
}, {
  title: "Dashboards",
  url: "/app/dashboards",
  icon: LayoutGrid
}, {
  title: "Datasets",
  url: "/app/datasets",
  icon: Database
}, {
  title: "Analytics",
  url: "/app/analytics",
  icon: BarChart3
}, {
  title: "AI Assistant",
  url: "/app/assistant",
  icon: Sparkles
}, {
  title: "Reports",
  url: "/app/reports",
  icon: FileText
}, {
  title: "Alerts",
  url: "/app/alerts",
  icon: Bell
}, {
  title: "Team",
  url: "/app/team",
  icon: Users
}, {
  title: "Settings",
  url: "/app/settings",
  icon: Settings
}];
export function Sidebar() {
  const {
    state
  } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useLocation().pathname;
  const isActive = (url, exact) => exact ? pathname === url : pathname === url || pathname.startsWith(url + "/");
  return <UiSidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader>
        <Link to="/" className="flex items-center gap-2 px-2 py-1.5">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg gradient-brand shadow-glow">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          {!collapsed && <span className="text-base font-semibold">InsightAI</span>}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map(item => {
              const active = isActive(item.url, item.exact);
              return <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={active}>
                      <Link to={item.url} className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span>{item.title}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>;
            })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link to="/" className="flex items-center gap-2">
                <LogOut className="h-4 w-4" />
                {!collapsed && <span>Sign out</span>}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </UiSidebar>;
}
