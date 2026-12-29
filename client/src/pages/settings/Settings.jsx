import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Badge } from "@/components/ui/Badge";
import { Switch } from "@/components/ui/Switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { Key, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
export default function Settings() {
  const [revealed, setRevealed] = useState({});
  const [keys, setKeys] = useState([{
    name: "Production",
    value: "sk_live_••••••••••••••••5e3a",
    created: "Jan 2026"
  }, {
    name: "Development",
    value: "sk_test_••••••••••••••••a912",
    created: "Dec 2025"
  }]);
  const [theme, setTheme] = useState("Dark");
  return <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account, organization, billing, and integrations.</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="glass border border-border/60">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="org">Organization</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="api">API Keys</TabsTrigger>
          <TabsTrigger value="notif">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4">
          <Card className="glass border-border/60 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" defaultValue="Ava Chen" />
              <Field label="Email" defaultValue="ava@insightai.com" />
              <Field label="Job title" defaultValue="Analytics Lead" />
              <Field label="Timezone" defaultValue="America/New_York" />
            </div>
            <Button className="mt-6 gradient-brand text-white shadow-glow" onClick={() => toast.success("Profile saved")}>Save changes</Button>
          </Card>
        </TabsContent>

        <TabsContent value="org" className="mt-4">
          <Card className="glass border-border/60 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Organization" defaultValue="Northwind Inc." />
              <Field label="Domain" defaultValue="northwind.com" />
              <Field label="Plan" defaultValue="Professional" />
              <Field label="Seats" defaultValue="24 / 50" />
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="mt-4">
          <Card className="glass border-border/60 p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Current plan</div>
                <div className="mt-1 text-2xl font-semibold">Professional</div>
                <div className="text-xs text-muted-foreground">$49 / month per seat · billed annually</div>
              </div>
              <Button className="gradient-brand text-white" onClick={() => toast.success("Upgrade request sent — our team will reach out")}>Upgrade to Enterprise</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="mt-4">
          <Card className="glass border-border/60 p-6">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-medium">API keys</div>
              <Button size="sm" className="gradient-brand text-white" onClick={() => {
              const v = `sk_live_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 10)}`;
              setKeys(k => [{
                name: `Key ${k.length + 1}`,
                value: v,
                created: new Date().toLocaleDateString()
              }, ...k]);
              toast.success("New API key created", {
                description: v
              });
            }}>Create key</Button>
            </div>
            {keys.map(k => <div key={k.name} className="flex items-center justify-between border-t border-border/50 py-3 text-sm">
                <div className="flex items-center gap-3">
                  <Key className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{k.name}</div>
                    <div className="text-xs text-muted-foreground font-mono">
                      {revealed[k.name] ? k.value.replace(/•+/g, "abc123def456ghi7") : k.value} · created {k.created}
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="glass border-border/60" onClick={() => setRevealed(r => ({
              ...r,
              [k.name]: !r[k.name]
            }))}>
                  {revealed[k.name] ? <><EyeOff className="mr-1 h-3.5 w-3.5" /> Hide</> : <><Eye className="mr-1 h-3.5 w-3.5" /> Reveal</>}
                </Button>
              </div>)}
          </Card>
        </TabsContent>

        <TabsContent value="notif" className="mt-4">
          <Card className="glass border-border/60 p-6 space-y-4">
            {["Weekly digest email", "Anomaly alerts", "Mentions and comments", "Dashboard shares"].map(n => <div key={n} className="flex items-center justify-between">
                <div className="text-sm">{n}</div>
                <Switch defaultChecked onCheckedChange={v => toast.success(`${n} ${v ? "enabled" : "disabled"}`)} />
              </div>)}
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="mt-4">
          <Card className="glass border-border/60 p-6">
            <div className="text-sm font-medium">Theme</div>
            <div className="mt-3 flex gap-3">
              {["Dark", "Light", "System"].map(t => <Badge key={t} onClick={() => {
              setTheme(t);
              toast.success(`Theme set to ${t}`);
            }} variant={theme === t ? "default" : "outline"} className={theme === t ? "gradient-brand text-white border-0 cursor-pointer" : "border-border/60 cursor-pointer"}>{t}</Badge>)}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Light mode coming soon.</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>;
}
function Field({
  label,
  ...props
}) {
  return <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      <Input className="glass border-border/60" {...props} />
    </div>;
}
