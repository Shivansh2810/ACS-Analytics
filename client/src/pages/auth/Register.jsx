import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Sparkles, Mail, Lock, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Field, Divider, GoogleButton } from "@/pages/auth/authFormHelpers";
import { useAuth } from "@/context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(name, email, password);
      navigate("/app");
    } catch (err) {
      toast.error("Sign up failed", { description: err?.message ?? String(err) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative grid min-h-screen place-items-center px-6 py-12">
      <div className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: "var(--gradient-hero)" }} />
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg gradient-brand shadow-glow">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-xl font-semibold">InsightAI</span>
        </Link>

        <Card className="glass-strong border-border/60 p-8 shadow-elegant">
          <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">14-day free trial. No card required.</p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <Field icon={User} label="Full name" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} />
            <Field icon={Mail} label="Work email" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Field icon={Lock} label="Password" type="password" placeholder="At least 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Button type="submit" disabled={loading} className="w-full gradient-brand text-white shadow-glow">
              {loading ? "Creating…" : "Create account"}
            </Button>
          </form>
          <Divider />
          <GoogleButton onClick={() => navigate("/app")} />
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Already have an account? <Link to="/auth" className="text-foreground hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
