import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Plus, MessageSquare, AtSign } from "lucide-react";
import { teamMembers } from "@/services/mockData";
const activity = [{
  who: "Ava Chen",
  what: "shared Q4 Executive Summary with the team",
  when: "2m ago"
}, {
  who: "Marcus Patel",
  what: "commented on Revenue Trend dashboard",
  when: "1h ago"
}, {
  who: "Sofia Garcia",
  what: "uploaded Customer_Master.xlsx",
  when: "3h ago"
}, {
  who: "James O'Connor",
  what: "mentioned you in Pipeline Forecast",
  when: "Yesterday"
}];
export default function Team() {
  return <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Team</h1>
          <p className="text-sm text-muted-foreground">Members, shared dashboards, and activity.</p>
        </div>
        <Button className="gradient-brand text-white shadow-glow"><Plus className="mr-1.5 h-4 w-4" /> Invite members</Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass border-border/60 p-6 lg:col-span-2">
          <div className="mb-4 text-sm font-medium">Members</div>
          <div className="space-y-2">
            {teamMembers.map(m => <div key={m.email} className="flex items-center justify-between rounded-lg border border-border/50 bg-background/30 p-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="grid h-9 w-9 place-items-center rounded-full gradient-brand text-xs font-semibold text-white">{m.initials}</div>
                    {m.online && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[var(--color-success)] ring-2 ring-background" />}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{m.name}</div>
                    <div className="text-xs text-muted-foreground">{m.email}</div>
                  </div>
                </div>
                <Badge variant="outline" className="border-border/60">{m.role}</Badge>
              </div>)}
          </div>
        </Card>

        <Card className="glass border-border/60 p-6">
          <div className="mb-4 text-sm font-medium">Activity feed</div>
          <div className="space-y-4">
            {activity.map((a, i) => <div key={i} className="flex gap-3">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  {i % 2 === 0 ? <MessageSquare className="h-3.5 w-3.5" /> : <AtSign className="h-3.5 w-3.5" />}
                </div>
                <div className="text-xs">
                  <p><span className="font-medium text-foreground">{a.who}</span> <span className="text-muted-foreground">{a.what}</span></p>
                  <p className="mt-0.5 text-muted-foreground">{a.when}</p>
                </div>
              </div>)}
          </div>
        </Card>
      </div>
    </div>;
}
