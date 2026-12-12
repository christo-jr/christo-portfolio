import { Activity, Code2, Layers, Sparkles, Terminal } from "lucide-react";

export interface EditorialRowItem {
  id: string;
  title: string;
  subtitle: string;
  rightTop: string;
  rightBottom?: string;
  description: string;
  tags: string[];
  accent?: "cyan" | "amber" | "neutral";
  previewVariant: "mediflow" | "oldschool" | "reactflash" | "fullstack" | "generic";
  previewLabel: string;
  highlights?: string[];
  githubUrl?: string;
  score?: number;
}

interface RowPreviewCardProps {
  item: EditorialRowItem | null;
}

/**
 * High-craft preview card thumbnail rendered inside the GSAP cursor-following
 * floating preview frame. Dynamically swaps visuals per hovered row.
 */
export default function RowPreviewCard({ item }: RowPreviewCardProps) {
  if (!item) return null;

  const isAmber = item.accent === "amber";
  const accentText = isAmber ? "text-amber-300" : "text-cyan-300";
  const accentBorder = isAmber ? "border-amber-400/30" : "border-cyan-400/30";
  const accentGlow = isAmber
    ? "radial-gradient(circle at 75% 20%, rgba(251,191,36,0.22), transparent 60%)"
    : "radial-gradient(circle at 75% 20%, rgba(34,211,238,0.22), transparent 60%)";

  return (
    <div className="w-[310px] overflow-hidden rounded-2xl border border-white/15 bg-[#161618] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.85)] backdrop-blur-md">
      {/* Top visual viewport */}
      <div
        className="relative h-40 w-full overflow-hidden border-b border-white/10 bg-[#101012] p-4"
        style={{ backgroundImage: accentGlow }}
      >
        <div className="flex items-center justify-between text-[10px] font-mono-code uppercase tracking-widest text-[#9CA3AF]">
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAmber ? "bg-amber-400" : "bg-cyan-400"
              }`}
            />
            {item.previewLabel}
          </span>
          <span>{item.rightTop}</span>
        </div>

        {/* Distinct editorial UI miniature per project/experience */}
        {item.previewVariant === "mediflow" && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#18181b]/90 px-3 py-2">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-cyan-400" />
                <span className="text-xs font-medium text-[#F5F5F5]">
                  Patient Queue · Live
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-emerald-400">
                97.0%
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Triage", "Vitals", "Slots"].map((pill, idx) => (
                <div
                  key={pill}
                  className="rounded-md border border-white/10 bg-[#141416] p-2"
                >
                  <div className="text-[10px] text-[#9CA3AF]">{pill}</div>
                  <div className="mt-0.5 font-mono-code text-xs font-semibold text-[#F5F5F5]">
                    0{idx + 4}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {item.previewVariant === "oldschool" && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#18181b]/90 px-3 py-1.5 text-[10px] font-mono-code text-[#9CA3AF]">
              <Layers className="h-3.5 w-3.5 text-amber-400" />
              <span>/home · /services · /about · /contact</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-amber-400/20 bg-[#141416] p-2.5">
                <span className="text-[10px] font-mono-code text-amber-300">
                  ROUTER
                </span>
                <p className="mt-1 text-xs font-medium text-[#F5F5F5]">
                  Multi-Page SPA
                </p>
              </div>
              <div className="rounded-lg border border-cyan-400/20 bg-[#141416] p-2.5">
                <span className="text-[10px] font-mono-code text-cyan-300">
                  PERF
                </span>
                <p className="mt-1 text-xs font-medium text-[#F5F5F5]">
                  99.0 Score
                </p>
              </div>
            </div>
          </div>
        )}

        {item.previewVariant === "reactflash" && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#18181b]/90 px-3 py-1.5 font-mono-code text-[10px]">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Code2 className="h-3.5 w-3.5" />
                <span>MCQ Quiz · 10 Questions</span>
              </span>
              <span className="text-[#9CA3AF]">localStorage</span>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono-code text-[10px]">
              <div className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-2 text-emerald-300">
                ✓ Correct State
              </div>
              <div className="rounded-md border border-rose-500/40 bg-rose-500/10 px-2.5 py-2 text-rose-300">
                ✕ Instant Feedback
              </div>
            </div>
          </div>
        )}

        {(item.previewVariant === "fullstack" ||
          item.previewVariant === "generic") && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#18181b]/90 px-3 py-2">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span className="font-mono-code text-[11px] text-[#F5F5F5]">
                  GET /api/portfolio
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-emerald-400">
                200 OK
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#141416] px-3 py-2 text-[11px] text-[#9CA3AF]">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>PostgreSQL + Express + React</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom caption area */}
      <div className="p-4">
        <h4 className="font-display text-sm font-semibold text-[#F5F5F5] line-clamp-1">
          {item.title}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF] line-clamp-2">
          {item.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={`rounded border px-2 py-0.5 font-mono-code text-[10px] ${accentBorder} bg-white/[0.03] ${accentText}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
