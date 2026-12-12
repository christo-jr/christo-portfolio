import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  ExternalLink,
  Layers,
} from "lucide-react";
import WatermarkHeader from "../components/WatermarkHeader";
import { usePortfolioData } from "../hooks/usePortfolioData";
import type { PortfolioItem } from "../data/portfolio";

function getBuildClassification(item: PortfolioItem) {
  const lowerCode = item.itemCode.toUpperCase();
  const lowerTitle = item.title.toLowerCase();

  if (lowerCode === "PRT-000001" || lowerTitle.includes("mediflow")) {
    return {
      isPrimaryFrontend: true,
      badge: item.metadata?.badge || "FRONTEND ARCHITECTURE",
      trackLabel: item.metadata?.track || "Collaborative Team Build",
    };
  }

  if (lowerCode === "PRT-000002" || lowerTitle.includes("oldschool")) {
    return {
      isPrimaryFrontend: false,
      badge: item.metadata?.badge || "CLASSWORK / REACT + TS MODULE",
      trackLabel: item.metadata?.track || "Multi-Route React + TS",
    };
  }

  return {
    isPrimaryFrontend: false,
    badge: item.metadata?.badge || "CLASSWORK / REACT STATE & STORAGE",
    trackLabel: item.metadata?.track || "React State & Persistence",
  };
}

export default function Services() {
  const { items } = usePortfolioData();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 space-y-10">
      <WatermarkHeader
        watermark="BUILDS"
        label="BUILDS & MODULES"
        metric={`${items.length} Developer Builds`}
        subtitle="Selected Engineering Builds"
        immediate
      />

      <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#9CA3AF]">
        A focused overview of my developer builds — including my collaborative
        frontend work on{" "}
        <span className="text-[#F5F5F5] font-medium">
          MediFlow Healthcare Portal
        </span>
        , alongside React, TypeScript, and state-persistence classwork modules.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item) => {
          const { isPrimaryFrontend, badge, trackLabel } =
            getBuildClassification(item);
          const highlights = item.metadata?.highlights ?? [];
          const githubUrl = item.metadata?.githubUrl;
          const isExpanded = expandedId === item.id;

          return (
            <article
              key={item.id}
              className={`group flex flex-col justify-between rounded-2xl border p-6 transition ${
                isPrimaryFrontend
                  ? "border-cyan-400/35 bg-[#16181c] hover:border-cyan-400/60"
                  : "border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#1C1C1C]"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono-code text-xs">
                  <span
                    className={
                      isPrimaryFrontend ? "text-cyan-300" : "text-amber-300"
                    }
                  >
                    {item.itemCode}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {item.isAvailable ? "Active Build" : "Archived"}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0e0e10] px-2.5 py-1 font-mono-code text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  {isPrimaryFrontend ? (
                    <Layers className="h-3 w-3 shrink-0 text-cyan-400" />
                  ) : (
                    <Code2 className="h-3 w-3 shrink-0 text-amber-400" />
                  )}
                  <span>{badge}</span>
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.description}
                  </p>
                </div>

                <div className="hairline-divider" />

                <div className="space-y-2 text-xs text-[#9CA3AF]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code uppercase tracking-wider">
                      Track
                    </span>
                    <span className="font-mono-code text-right text-[#F5F5F5]">
                      {trackLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code uppercase tracking-wider">
                      Quality Score
                    </span>
                    <span className="font-mono-code text-cyan-300">
                      {item.performanceScore}%
                    </span>
                  </div>
                </div>

                {highlights.length > 0 && (
                  <ul className="space-y-1.5 pt-1 text-xs text-[#9CA3AF]">
                    {highlights.map((hl) => (
                      <li key={hl} className="flex items-center gap-2">
                        <span
                          className={`h-1 w-1 shrink-0 rounded-full ${
                            isPrimaryFrontend ? "bg-cyan-400" : "bg-amber-400"
                          }`}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {isExpanded && (
                  <div className="rounded-xl border border-white/10 bg-[#0e0e10] p-3.5 space-y-2 text-xs text-[#9CA3AF]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code uppercase tracking-wider">
                        Published
                      </span>
                      <span className="font-mono-code text-[#F5F5F5]">
                        {item.publishedDate}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code uppercase tracking-wider">
                        Views
                      </span>
                      <span className="font-mono-code text-[#F5F5F5]">
                        {item.viewCount}
                      </span>
                    </div>
                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 font-mono-code text-cyan-300 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Open Repository
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#0e0e10] px-2.5 py-1 font-mono-code text-[11px] text-[#9CA3AF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) =>
                        prev === item.id ? null : item.id,
                      )
                    }
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#0e0e10] hover:border-cyan-400/50 py-2.5 px-3 text-xs font-medium text-[#F5F5F5] transition cursor-pointer"
                  >
                    <span>
                      {isExpanded ? "Hide Details" : "View Project Details"}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-cyan-400 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <Link
                    to="/contact"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#F5F5F5] hover:bg-cyan-300 py-2.5 px-3 text-xs font-semibold text-[#0e0e10] transition"
                  >
                    <span>Inquire About Build</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
