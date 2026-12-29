import { SidebarTrigger } from "@/components/ui/Sidebar";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Search, Bell, Sparkles } from "lucide-react";
import ThemeToggle from "@/components/common/ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 glass-strong flex h-14 items-center gap-3 border-b border-border/60 px-4">
      <SidebarTrigger />
      <div className="relative hidden flex-1 max-w-md md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search dashboards, datasets, KPIs…" className="pl-9 glass border-border/60" />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" size="sm" className="glass border-border/60 gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> Ask AI
        </Button>
        <ThemeToggle />
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-[10px] gradient-brand text-white border-0">3</Badge>
        </Button>
        <div className="grid h-8 w-8 place-items-center rounded-full gradient-brand text-xs font-semibold text-white">AC</div>
      </div>
    </header>
  );
}
