import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";
import { Link } from "react-router-dom";
import UnicornScene from "../../components/UnicornScene";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: "loading" });

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = (await response.json()) as {
        authenticated?: boolean;
        user?: string;
        message?: string;
      };

      if (response.ok && data.authenticated) {
        setStatus({
          type: "success",
          message: `Signed in as ${data.user ?? username}. Session token issued.`,
        });
      } else {
        setStatus({
          type: "error",
          message: data.message || "Invalid username or password.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Auth backend offline at localhost:4000. Start Express server to sign in.",
      });
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0e0e10] text-[#F5F5F5] flex items-center justify-center p-6">
      <UnicornScene className="absolute inset-0 h-full w-full" />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-[#141414]/95 p-8 shadow-2xl backdrop-blur-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono-code text-xs text-[#9CA3AF] hover:text-cyan-300 mb-6 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Portfolio
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-white/10 text-amber-400">
            <LockKeyhole className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#9CA3AF]">
              /ADMIN
            </span>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
              Admin Access
            </h1>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#9CA3AF] mb-6">
          Authenticate with Express API to manage portfolio records.
        </p>

        {status.type === "success" && (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{status.message}</span>
          </div>
        )}

        {status.type === "error" && (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{status.message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono-code text-xs uppercase tracking-wider text-[#9CA3AF] mb-1.5">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter admin username"
              className="w-full rounded-xl border border-white/10 bg-[#0e0e10] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#9CA3AF]/50 focus:border-cyan-400/70 focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block font-mono-code text-xs uppercase tracking-wider text-[#9CA3AF] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-white/10 bg-[#0e0e10] px-3.5 py-2.5 pr-10 text-sm text-[#F5F5F5] placeholder-[#9CA3AF]/50 focus:border-cyan-400/70 focus:outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#F5F5F5]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={status.type === "loading"}
            className="w-full rounded-lg bg-[#F5F5F5] hover:bg-cyan-300 disabled:opacity-60 text-[#0e0e10] font-semibold py-2.5 text-sm transition cursor-pointer"
          >
            {status.type === "loading" ? "Authenticating..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
