import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import WatermarkHeader from "../components/WatermarkHeader";

const WEB3FORMS_ACCESS_KEY = "9af390d9-1a68-4c50-9a54-b26f36e9e28b";

type SubmitStatus =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: "loading" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          message,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setName("");
        setEmail("");
        setMessage("");
        setStatus({
          type: "success",
          message: "Message sent! I'll get back to you soon.",
        });
      } else {
        setStatus({
          type: "error",
          message:
            data.message ||
            "Unable to send message right now. Please try again or email directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending message. Please check your connection and try again.",
      });
    }
  }

  function clearFeedback() {
    if (status.type === "success" || status.type === "error") {
      setStatus({ type: "idle" });
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 space-y-10">
      <WatermarkHeader
        watermark="CONTACT"
        label="CONTACT"
        metric="Direct Inquiry"
        subtitle="Freelance · Full-Stack Collaboration"
        immediate
      />

      <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#9CA3AF]">
        Have a project idea, frontend architecture need, or full-stack build in
        mind? Send a message below or connect directly on GitHub.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <form
          onSubmit={handleSubmit}
          className="md:col-span-2 rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8 space-y-5"
        >
          {status.type === "success" && (
            <div
              role="status"
              className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{status.message}</span>
            </div>
          )}

          {status.type === "error" && (
            <div
              role="alert"
              className="flex items-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{status.message}</span>
            </div>
          )}

          <div>
            <label className="block font-mono-code text-xs uppercase tracking-wider text-[#9CA3AF] mb-2">
              Your Name
            </label>
            <input
              type="text"
              required
              disabled={status.type === "loading"}
              value={name}
              onChange={(e) => {
                clearFeedback();
                setName(e.target.value);
              }}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9CA3AF]/50 focus:border-cyan-400/70 focus:outline-none disabled:opacity-60 transition"
            />
          </div>

          <div>
            <label className="block font-mono-code text-xs uppercase tracking-wider text-[#9CA3AF] mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              disabled={status.type === "loading"}
              value={email}
              onChange={(e) => {
                clearFeedback();
                setEmail(e.target.value);
              }}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9CA3AF]/50 focus:border-cyan-400/70 focus:outline-none disabled:opacity-60 transition"
            />
          </div>

          <div>
            <label className="block font-mono-code text-xs uppercase tracking-wider text-[#9CA3AF] mb-2">
              Message
            </label>
            <textarea
              rows={5}
              required
              disabled={status.type === "loading"}
              value={message}
              onChange={(e) => {
                clearFeedback();
                setMessage(e.target.value);
              }}
              placeholder="Tell me about your project scope, stack, or timeline..."
              className="w-full rounded-xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9CA3AF]/50 focus:border-cyan-400/70 focus:outline-none disabled:opacity-60 transition"
            />
          </div>

          <button
            type="submit"
            disabled={status.type === "loading"}
            className="inline-flex items-center gap-2 rounded-lg bg-[#F5F5F5] hover:bg-cyan-300 disabled:opacity-60 disabled:cursor-not-allowed px-5 py-2.5 text-sm font-semibold text-[#0e0e10] transition cursor-pointer"
          >
            {status.type === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Message
              </>
            )}
          </button>
        </form>

        <aside className="rounded-2xl border border-white/10 bg-[#141414] p-6 space-y-5 h-fit">
          <div className="border-b border-white/10 pb-3">
            <h2 className="font-display text-lg font-semibold text-[#F5F5F5]">
              Direct Links
            </h2>
          </div>

          <a
            href="mailto:christoadalson@gmail.com"
            className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1C1C1C] px-4 py-3 text-sm text-[#F5F5F5] hover:border-amber-400/50 transition"
          >
            <span className="flex items-center gap-2.5 font-mono-code text-xs">
              <Mail className="h-4 w-4 shrink-0 text-amber-400" />
              <span className="truncate">christoadalson@gmail.com</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
          </a>

          <a
            href="https://github.com/christo-jr"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1C1C1C] px-4 py-3 text-sm text-[#F5F5F5] hover:border-cyan-400/40 transition"
          >
            <span className="flex items-center gap-2.5 font-mono-code text-xs">
              <GitBranch className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>github.com/christo-jr</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
          </a>

          <a
            href="https://instagram.com/christo_j_r_2006"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1C1C1C] px-4 py-3 text-sm text-[#F5F5F5] hover:border-amber-400/50 transition"
          >
            <span className="flex items-center gap-2.5 font-mono-code text-xs">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-amber-400"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@christo_j_r_2006</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
          </a>
        </aside>
      </div>
    </div>
  );
}
