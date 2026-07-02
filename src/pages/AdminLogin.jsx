import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/ui/Toast";
import { Lock, Mail, Eye, EyeOff, Shield, Loader2 } from "lucide-react";

export default function AdminLogin() {
  const { login, user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect via effect (not during render)
  useEffect(() => {
    if (user) {
      navigate("/admin", { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back, Admin!");
      navigate("/admin", { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      const msg =
        err.code === "auth/invalid-credential"
          ? "Invalid email or password."
          : err.code === "auth/too-many-requests"
          ? "Too many attempts. Please try again later."
          : err.code === "auth/user-not-found"
          ? "No admin account found with this email."
          : "Login failed. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-display text-3xl font-bold text-surface-800">Admin Login</h1>
          <p className="mt-2 text-sm text-surface-500">
            Sign in to access the administration dashboard
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-surface-200 bg-white p-6 shadow-card sm:p-8"
        >
          {/* Email */}
          <div className="mb-5">
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-semibold text-surface-700">
              <Mail className="mr-1 inline h-4 w-4 text-primary-500" />
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none disabled:opacity-50"
              placeholder="admin@onlymaids.in"
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold text-surface-700">
              <Lock className="mr-1 inline h-4 w-4 text-primary-500" />
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 pr-12 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none disabled:opacity-50"
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                Sign In
              </>
            )}
          </button>

          <p className="mt-4 text-center text-xs text-surface-400">
            Admin accounts are managed via Firebase Console.
          </p>
        </form>
      </div>
    </div>
  );
}
