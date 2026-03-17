import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type UserRole, useAuth } from "@/context/AuthContext";
import { Brain } from "lucide-react";
import { useState } from "react";

interface SignupPageProps {
  onNavigate: (page: string) => void;
}

const ROLE_DASHBOARD: Record<UserRole, string> = {
  User: "user-dashboard",
  Admin: "admin-dashboard",
  "Peer Support": "peer-dashboard",
};

export function SignupPage({ onNavigate }: SignupPageProps) {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("User");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login({ name: name || "Demo User", role, email });
    onNavigate(ROLE_DASHBOARD[role]);
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md fade-in">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-health-blue flex items-center justify-center mx-auto mb-4">
            <Brain size={24} className="text-white" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Create account
          </h1>
          <p className="text-muted-foreground mt-2">
            Join Sahaaya AI — your recovery partner
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name" className="text-sm font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                data-ocid="auth.input"
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label className="text-sm font-medium">I am joining as</Label>
              <div
                className="mt-2 grid grid-cols-3 gap-2"
                data-ocid="auth.role_select"
              >
                {(["User", "Admin", "Peer Support"] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${
                      role === r
                        ? "bg-health-blue text-white border-health-blue"
                        : "border-border text-muted-foreground hover:border-health-blue hover:text-health-blue"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <Button
              type="submit"
              data-ocid="auth.submit_button"
              className="w-full bg-health-blue hover:bg-blue-600 text-white h-11 rounded-xl text-base"
            >
              Create Account
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => onNavigate("login")}
              className="text-health-blue hover:underline font-medium"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
