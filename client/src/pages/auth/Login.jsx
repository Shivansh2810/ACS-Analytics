import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { Sparkles, Mail, Lock, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Field, Divider, GoogleButton } from "@/pages/auth/authFormHelpers";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [signinEmail, setSigninEmail] = useState("");
  const [signinPassword, setSigninPassword] = useState("");
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const submitSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(signinEmail, signinPassword);
      navigate("/app");
    } catch (err) {
      toast.error("Sign in failed", { description: err?.message ?? String(err) });
    } finally {
      setLoading(false);
    }
  };

  const submitSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(name, signupEmail, signupPassword);
      navigate("/app");
    } catch (err) {
      toast.error("Sign up failed", { description: err?.message ?? String(err) });
    } finally {
      setLoading(false);
    }
  };

  return <div className="relative grid min-h-screen place-items-center px-6 py-12">
      <div className="pointer-events-none absolute inset-0 -z-10" style={{
      backgroundImage: "var(--gradient-hero)"
    }} />
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg gradient-brand shadow-glow">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-xl font-semibold">InsightAI</span>
        </Link>

        <Card className="glass-strong border-border/60 p-8 shadow-elegant">
          <Tabs defaultValue="signin">
            <TabsList className="mb-6 grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Create account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
              <p className="mt-1 text-sm text-muted-foreground">Sign in to your workspace.</p>
              <form onSubmit={submitSignIn} className="mt-6 space-y-4">
                <Field icon={Mail} label="Email" type="email" placeholder="you@company.com" value={signinEmail} onChange={(e) => setSigninEmail(e.target.value)} required />
                <Field icon={Lock} label="Password" type="password" placeholder="••••••••" value={signinPassword} onChange={(e) => setSigninPassword(e.target.value)} required />
                <div className="flex justify-end">
                  <button type="button" className="text-xs text-muted-foreground hover:text-foreground">Forgot password?</button>
                </div>
                <Button type="submit" disabled={loading} className="w-full gradient-brand text-white shadow-glow">
                  {loading ? "Signing in…" : "Sign in"}
                </Button>
              </form>
              <Divider />
              <GoogleButton onClick={() => navigate("/app")} />
            </TabsContent>

            <TabsContent value="signup">
              <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
              <p className="mt-1 text-sm text-muted-foreground">14-day free trial. No card required.</p>
              <form onSubmit={submitSignUp} className="mt-6 space-y-4">
                <Field icon={User} label="Full name" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} />
                <Field icon={Mail} label="Work email" type="email" placeholder="you@company.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} required />
                <Field icon={Lock} label="Password" type="password" placeholder="At least 8 characters" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} required />
                <Button type="submit" disabled={loading} className="w-full gradient-brand text-white shadow-glow">
                  {loading ? "Creating…" : "Create account"}
                </Button>
              </form>
              <Divider />
              <GoogleButton onClick={() => navigate("/app")} />
            </TabsContent>
          </Tabs>
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          By continuing you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </div>;
}
