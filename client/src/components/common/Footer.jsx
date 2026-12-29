import { Twitter, Github, Linkedin, Sparkles } from "lucide-react";

const columns = [
  { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
  { title: "Company", links: ["About", "Customers", "Contact", "Careers"] },
  { title: "Legal", links: ["Privacy Policy", "Terms", "Security", "DPA"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg gradient-brand">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold">InsightAI</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            AI-powered business intelligence for modern teams.
          </p>
          <div className="mt-4 flex gap-3 text-muted-foreground">
            <Twitter className="h-4 w-4 hover:text-foreground" />
            <Github className="h-4 w-4 hover:text-foreground" />
            <Linkedin className="h-4 w-4 hover:text-foreground" />
          </div>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <div className="mb-3 text-sm font-medium">{c.title}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {c.links.map((l) => (
                <li key={l} className="hover:text-foreground cursor-pointer">{l}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground">
        © 2026 InsightAI, Inc. All rights reserved.
      </div>
    </footer>
  );
}
