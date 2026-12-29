const revenueTrend = [{
  month: "Jan",
  revenue: 42000,
  profit: 12000,
  target: 40000
}, {
  month: "Feb",
  revenue: 48000,
  profit: 14500,
  target: 42000
}, {
  month: "Mar",
  revenue: 51000,
  profit: 16200,
  target: 45000
}, {
  month: "Apr",
  revenue: 47000,
  profit: 15100,
  target: 47000
}, {
  month: "May",
  revenue: 58000,
  profit: 19800,
  target: 50000
}, {
  month: "Jun",
  revenue: 64000,
  profit: 22400,
  target: 54000
}, {
  month: "Jul",
  revenue: 71000,
  profit: 25600,
  target: 58000
}, {
  month: "Aug",
  revenue: 76000,
  profit: 28100,
  target: 62000
}, {
  month: "Sep",
  revenue: 82000,
  profit: 31200,
  target: 66000
}, {
  month: "Oct",
  revenue: 89000,
  profit: 34500,
  target: 70000
}, {
  month: "Nov",
  revenue: 94000,
  profit: 37800,
  target: 74000
}, {
  month: "Dec",
  revenue: 102000,
  profit: 41200,
  target: 78000
}];
const salesByCategory = [{
  category: "SaaS",
  sales: 48200
}, {
  category: "Services",
  sales: 32100
}, {
  category: "Hardware",
  sales: 21500
}, {
  category: "Training",
  sales: 14800
}, {
  category: "Support",
  sales: 11200
}];
const customerSegments = [{
  name: "Enterprise",
  value: 42
}, {
  name: "Mid-Market",
  value: 28
}, {
  name: "SMB",
  value: 19
}, {
  name: "Startup",
  value: 11
}];
const miniSpark = seed => Array.from({
  length: 12
}, (_, i) => ({
  x: i,
  y: Math.round(40 + Math.sin(i / 1.5 + seed) * 12 + i * (2 + seed % 3))
}));
const aiInsights = [{
  title: "Revenue up 15.2% MoM",
  body: "Enterprise segment drove $182K in new ARR — 3.4× the trailing quarter average.",
  tag: "Growth"
}, {
  title: "Customer retention improved 12%",
  body: "Net revenue retention hit 118% on the back of the new onboarding flow.",
  tag: "Retention"
}, {
  title: "Forecast: Q1 to exceed plan by 8%",
  body: "Model confidence 92%. Largest risk: pipeline coverage in EMEA (1.8×, target 3×).",
  tag: "Forecast"
}, {
  title: "Anomaly detected in refund rate",
  body: "Refunds in the Hardware category spiked 2.1σ on Nov 18 — recommend review.",
  tag: "Alert"
}];
const datasets = [{
  name: "Sales_2024_Q4.csv",
  rows: 18420,
  cols: 14,
  size: "2.4 MB",
  updated: "2h ago",
  health: 98
}, {
  name: "Customer_Master.xlsx",
  rows: 6210,
  cols: 28,
  size: "1.1 MB",
  updated: "1d ago",
  health: 94
}, {
  name: "Marketing_Spend.json",
  rows: 2840,
  cols: 9,
  size: "640 KB",
  updated: "3d ago",
  health: 100
}, {
  name: "Product_Telemetry.csv",
  rows: 412300,
  cols: 22,
  size: "48 MB",
  updated: "12m ago",
  health: 91
}, {
  name: "NPS_Survey_Nov.csv",
  rows: 1840,
  cols: 11,
  size: "210 KB",
  updated: "5d ago",
  health: 88
}];
const teamMembers = [{
  name: "Ava Chen",
  role: "Analytics Lead",
  email: "ava@insightai.com",
  initials: "AC",
  online: true
}, {
  name: "Marcus Patel",
  role: "Data Scientist",
  email: "marcus@insightai.com",
  initials: "MP",
  online: true
}, {
  name: "Sofia Garcia",
  role: "BI Engineer",
  email: "sofia@insightai.com",
  initials: "SG",
  online: false
}, {
  name: "James O'Connor",
  role: "Product Manager",
  email: "james@insightai.com",
  initials: "JO",
  online: true
}, {
  name: "Priya Sharma",
  role: "Executive Sponsor",
  email: "priya@insightai.com",
  initials: "PS",
  online: false
}];
const alerts = [{
  name: "Revenue below target",
  metric: "Daily revenue",
  condition: "< $8,000",
  status: "active",
  triggered: 2
}, {
  name: "Churn spike",
  metric: "Weekly churn",
  condition: "> 3%",
  status: "active",
  triggered: 0
}, {
  name: "Conversion drop",
  metric: "Trial → Paid",
  condition: "< 18%",
  status: "paused",
  triggered: 1
}, {
  name: "API error rate",
  metric: "5xx rate",
  condition: "> 0.5%",
  status: "active",
  triggered: 5
}];
const reports = [{
  name: "Q4 Executive Summary",
  type: "PDF",
  updated: "1h ago",
  author: "Ava Chen"
}, {
  name: "Monthly Revenue Deep Dive",
  type: "PDF",
  updated: "Yesterday",
  author: "Marcus Patel"
}, {
  name: "Customer Cohort Analysis",
  type: "Excel",
  updated: "3d ago",
  author: "Sofia Garcia"
}, {
  name: "Pipeline Forecast",
  type: "PDF",
  updated: "1w ago",
  author: "James O'Connor"
}];
const suggestedPrompts = ["What was revenue last month?", "Show me the top 10 customers by ARR", "Predict next quarter sales", "Why did profit decrease in April?", "Compare SaaS vs Services growth", "Which region has the highest churn?"];

module.exports = { revenueTrend, salesByCategory, customerSegments, miniSpark, aiInsights, datasets, teamMembers, alerts, reports, suggestedPrompts };
