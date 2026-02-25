import { Layout } from "@/components/Layout";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Auth() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const [isLogin, setIsLogin] = useState(searchParams.get("tab") !== "register");
  const { login, register, user } = useAuth();
  const { toast } = useToast();

  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"seeker" | "owner">("seeker");

  useEffect(() => {
    if (user) {
      setLocation("/dashboard");
    }
  }, [user, setLocation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      login.mutate({ email, password }, {
        onSuccess: () => {
          toast({ title: "Welcome back!", description: "Successfully logged in." });
          setLocation("/dashboard");
        },
        onError: (err) => {
          toast({ variant: "destructive", title: "Login failed", description: err.message });
        }
      });
    } else {
      register.mutate({ email, password, name, role }, {
        onSuccess: () => {
          toast({ title: "Account created!", description: "Welcome to PGPal." });
          setLocation("/dashboard");
        },
        onError: (err) => {
          toast({ variant: "destructive", title: "Registration failed", description: err.message });
        }
      });
    }
  };

  const isPending = login.isPending || register.isPending;

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-md w-full bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-border">
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-bold text-secondary mb-2">
              {isLogin ? "Welcome Back" : "Create an Account"}
            </h2>
            <p className="text-muted-foreground">
              {isLogin ? "Sign in to access your saved PGs and chats." : "Join the community to find or list a PG."}
            </p>
          </div>

          <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl mb-8">
            <button
              type="button"
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${isLogin ? 'bg-white dark:bg-slate-800 text-secondary shadow-sm' : 'text-muted-foreground hover:text-secondary'}`}
              onClick={() => setIsLogin(true)}
            >
              Log In
            </button>
            <button
              type="button"
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${!isLogin ? 'bg-white dark:bg-slate-800 text-secondary shadow-sm' : 'text-muted-foreground hover:text-secondary'}`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-secondary">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-secondary"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-secondary">I want to...</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRole("seeker")}
                      className={`py-3 rounded-xl border-2 text-sm font-bold transition-all ${role === 'seeker' ? 'border-primary text-primary bg-primary/5' : 'border-border text-muted-foreground hover:border-slate-300'}`}
                    >
                      Find a PG
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole("owner")}
                      className={`py-3 rounded-xl border-2 text-sm font-bold transition-all ${role === 'owner' ? 'border-primary text-primary bg-primary/5' : 'border-border text-muted-foreground hover:border-slate-300'}`}
                    >
                      List a PG
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-secondary">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-secondary"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-secondary">Password</label>
                {isLogin && <a href="#" className="text-xs text-primary hover:underline">Forgot?</a>}
              </div>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-secondary"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center mt-6"
            >
              {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? "Sign In" : "Create Account")}
            </button>
          </form>

        </div>
      </div>
    </Layout>
  );
}
