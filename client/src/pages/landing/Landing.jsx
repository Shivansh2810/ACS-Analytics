import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, BarChart3, Brain, TrendingUp, Bell, Zap, LineChart, Users, ArrowRight, Play, Check, Twitter, Github, Linkedin } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar, Tooltip } from "recharts";
import { revenueTrend, salesByCategory } from "@/services/mockData";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
const features = [{
  icon: Sparkles,
  title: "AI Dashboard Generator",
  body: "Upload a dataset and get a publish-ready dashboard in seconds."
}, {
  icon: Brain,
  title: "Natural Language Analytics",
  body: "Ask questions in plain English. Get charts, tables, and answers."
}, {
  icon: TrendingUp,
  title: "Predictive Analytics",
  body: "Forecast revenue, churn, and demand with built-in ML models."
}, {
  icon: BarChart3,
  title: "KPI Monitoring",
  body: "Track the metrics that matter with live, customizable KPIs."
}, {
  icon: Zap,
  title: "AutoML",
  body: "Train models on your data without writing a line of code."
}, {
  icon: LineChart,
  title: "Data Visualization",
  body: "12+ chart types, drag-and-drop builder, beautiful by default."
}, {
  icon: Bell,
  title: "Smart Alerts",
  body: "Anomaly detection and threshold alerts delivered in real time."
}, {
  icon: Users,
  title: "Team Collaboration",
  body: "Share dashboards, comment, mention, and stay in sync."
}];
const testimonials = [{
  quote: "InsightAI replaced three tools and gave our team a 6× speedup on reporting.",
  name: "Elena Park",
  role: "VP Analytics, Northwind"
}, {
  quote: "Our execs ask questions in plain English and get answers. It's transformative.",
  name: "David Liu",
  role: "CFO, Helio Logistics"
}, {
  quote: "The AI dashboard generator alone is worth the price. Genuinely magical.",
  name: "Aisha Bello",
  role: "Head of Data, Mercato"
}];
const tiers = [{
  name: "Starter",
  price: "$0",
  period: "/mo",
  desc: "For individuals exploring data.",
  features: ["3 dashboards", "1 GB storage", "Community support", "Basic AI insights"],
  cta: "Start free"
}, {
  name: "Professional",
  price: "$49",
  period: "/mo per seat",
  desc: "For growing teams.",
  features: ["Unlimited dashboards", "100 GB storage", "AI Assistant + AutoML", "Forecasting & alerts", "Priority support"],
  cta: "Start free trial",
  featured: true
}, {
  name: "Enterprise",
  price: "Custom",
  period: "",
  desc: "Security, scale, and SSO.",
  features: ["SSO + SCIM", "Unlimited storage", "Private cloud", "Dedicated CSM", "99.99% SLA"],
  cta: "Contact sales"
}];
export default function Landing() {
  return <div className="min-h-screen">
      <Navbar />
      <Hero />
      <LogoStrip />
      <Features />
      <DashboardPreview />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>;
}
function Hero() {
  return <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" style={{
      backgroundImage: "var(--gradient-hero)"
    }} />
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 text-center">
        <Badge variant="outline" className="glass mb-6 gap-1.5 border-border/60 py-1.5 px-3">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs">Now with GPT-powered insights</span>
        </Badge>
        <h1 className="mx-auto max-w-4xl text-balance text-5xl font-semibold tracking-tight md:text-7xl">
          Turn business data into{" "}
          <span className="gradient-text">actionable insights</span> using AI
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
          Upload data, create dashboards, ask questions in natural language, and get AI-powered insights instantly — no SQL required.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="gradient-brand text-white shadow-glow hover:opacity-95">
            <Link to="/app">Start free trial <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
          <Button size="lg" variant="outline" className="glass border-border/70">
            <Play className="mr-1 h-4 w-4" /> Watch demo
          </Button>
        </div>

        <div className="relative mx-auto mt-16 max-w-6xl">
          <div className="glass-strong rounded-2xl p-3 shadow-elegant shadow-glow">
            <HeroDashboard />
          </div>
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-primary/20 blur-3xl" />
        </div>
      </div>
    </section>;
}
function HeroDashboard() {
  return <div className="grid gap-3 rounded-xl bg-background/40 p-4 md:grid-cols-3">
      {[{
      label: "Revenue",
      value: "$1.24M",
      change: "+15.2%"
    }, {
      label: "Customers",
      value: "8,412",
      change: "+9.4%"
    }, {
      label: "Growth",
      value: "24.6%",
      change: "+3.1%"
    }].map(k => <div key={k.label} className="glass rounded-lg p-4">
          <div className="text-xs text-muted-foreground">{k.label}</div>
          <div className="mt-1 flex items-baseline justify-between">
            <div className="text-2xl font-semibold">{k.value}</div>
            <span className="text-xs text-[var(--color-success)]">{k.change}</span>
          </div>
          <div className="mt-2 h-12">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend}>
                <defs>
                  <linearGradient id={`g-${k.label}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.65 0.22 285)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="oklch(0.65 0.22 285)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="revenue" stroke="oklch(0.7 0.22 290)" strokeWidth={2} fill={`url(#g-${k.label})`} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>)}
      <div className="glass rounded-lg p-4 md:col-span-2">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-sm font-medium">Revenue trend</div>
          <Badge variant="secondary" className="bg-primary/15 text-primary">12M</Badge>
        </div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueTrend}>
              <defs>
                <linearGradient id="hero-rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.65 0.22 285)" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="oklch(0.65 0.22 285)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip contentStyle={{
              background: "oklch(0.2 0.03 270)",
              border: "1px solid oklch(1 0 0 / 10%)",
              borderRadius: 8
            }} />
              <Area type="monotone" dataKey="revenue" stroke="oklch(0.72 0.22 290)" strokeWidth={2} fill="url(#hero-rev)" />
              <Area type="monotone" dataKey="profit" stroke="oklch(0.7 0.2 305)" strokeWidth={2} fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="glass rounded-lg p-4">
        <div className="mb-2 text-sm font-medium">Sales by category</div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesByCategory}>
              <Tooltip cursor={{
              fill: "oklch(1 0 0 / 5%)"
            }} contentStyle={{
              background: "oklch(0.2 0.03 270)",
              border: "1px solid oklch(1 0 0 / 10%)",
              borderRadius: 8
            }} />
              <Bar dataKey="sales" radius={[6, 6, 0, 0]} fill="oklch(0.65 0.22 290)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>;
}
function LogoStrip() {
  const logos = ["Northwind", "Helio", "Mercato", "Acme Co", "Lumen", "Vertex", "Brightline"];
  return <div className="border-y border-border/50 bg-background/30 py-8">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-6 text-center text-xs uppercase tracking-widest text-muted-foreground">
          Trusted by teams at fast-growing companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-70">
          {logos.map(l => <span key={l} className="text-lg font-semibold tracking-tight text-muted-foreground">{l}</span>)}
        </div>
      </div>
    </div>;
}
function Features() {
  return <section id="features" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Everything you need to act on data</h2>
        <p className="mt-4 text-muted-foreground">A complete BI platform with AI built in from the ground up.</p>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {features.map(f => <Card key={f.title} className="glass group relative overflow-hidden border-border/60 p-6 transition-all hover:-translate-y-1 hover:shadow-glow">
            <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg gradient-brand shadow-glow">
              <f.icon className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-base font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
          </Card>)}
      </div>
    </section>;
}
function DashboardPreview() {
  return <section id="preview" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Badge variant="outline" className="mb-4 border-border/60">Product</Badge>
          <h2 className="text-4xl font-semibold tracking-tight">A dashboard your CEO will actually use</h2>
          <p className="mt-4 text-muted-foreground">
            Self-serve analytics with the polish of a consumer app. Drag, drop, ask, share — done.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {["Drag-and-drop visualization builder", "ChatGPT-style AI assistant on every dashboard", "Forecasting with confidence intervals", "Export to PDF, Excel, CSV"].map(i => <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--color-success)]" /> {i}</li>)}
          </ul>
          <Button asChild className="mt-8 gradient-brand text-white shadow-glow"><Link to="/app">Open product tour</Link></Button>
        </div>
        <div className="glass-strong rounded-2xl p-3 shadow-elegant">
          <HeroDashboard />
        </div>
      </div>
    </section>;
}
function Testimonials() {
  return <section id="testimonials" className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="text-center text-4xl font-semibold tracking-tight">Loved by data teams</h2>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {testimonials.map(t => <Card key={t.name} className="glass border-border/60 p-6">
            <p className="text-sm leading-relaxed text-foreground/90">"{t.quote}"</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full gradient-brand text-sm font-semibold text-white">
                {t.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </Card>)}
      </div>
    </section>;
}
function Pricing() {
  return <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-semibold tracking-tight">Pricing that scales with you</h2>
        <p className="mt-4 text-muted-foreground">Start free. Upgrade when you're ready.</p>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {tiers.map(t => <Card key={t.name} className={`relative p-8 ${t.featured ? "glass-strong border-primary/50 shadow-glow" : "glass border-border/60"}`}>
            {t.featured && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-brand text-white border-0">Most popular</Badge>}
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-semibold">{t.price}</span>
              <span className="text-sm text-muted-foreground">{t.period}</span>
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              {t.features.map(f => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--color-success)]" /> {f}</li>)}
            </ul>
            <Button asChild className={`mt-8 w-full ${t.featured ? "gradient-brand text-white" : ""}`} variant={t.featured ? "default" : "outline"}>
              <Link to="/app">{t.cta}</Link>
            </Button>
          </Card>)}
      </div>
    </section>;
}
function CTA() {
  return <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="glass-strong relative overflow-hidden rounded-3xl p-12 text-center shadow-elegant">
        <div className="pointer-events-none absolute inset-0" style={{
        backgroundImage: "var(--gradient-hero)"
      }} />
        <div className="relative">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Start turning data into decisions</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">14-day free trial. No credit card required.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button asChild size="lg" className="gradient-brand text-white shadow-glow"><Link to="/app">Start free trial</Link></Button>
            <Button size="lg" variant="outline" className="glass border-border/70">Talk to sales</Button>
          </div>
        </div>
      </div>
    </section>;
}
