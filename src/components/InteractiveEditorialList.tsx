import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import RowPreviewCard, { type EditorialRowItem } from "./RowPreviewCard";

gsap.registerPlugin(ScrollTrigger);

interface InteractiveEditorialListProps {
  items: EditorialRowItem[];
  emptyMessage?: string;
}

/**
 * Stacked editorial row list with hairline dividers (`1px solid rgba(255,255,255,0.1)`),
 * GSAP scroll-triggered line draw & row entrance, and a tilted cursor-following
 * floating preview card powered by `gsap.quickTo`.
 */
export default function InteractiveEditorialList({
  items,
  emptyMessage = "No records found.",
}: InteractiveEditorialListProps) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const [hoveredItem, setHoveredItem] = useState<EditorialRowItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const quickRotRef = useRef<gsap.QuickToFunc | null>(null);
  const lastXRef = useRef<number>(0);

  // Scroll-triggered hairline draw + staggered row entrance
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const lines = container.querySelectorAll<HTMLElement>("[data-row-line]");
      const rows = container.querySelectorAll<HTMLElement>("[data-row-content]");

      gsap.fromTo(
        lines,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        rows,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            once: true,
          },
        },
      );
    }, container);

    return () => {
      ctx.revert();
    };
  }, [items]);

  // Cursor-following floating tilted preview card (`gsap.quickTo`)
  useEffect(() => {
    const previewEl = previewRef.current;
    if (!previewEl) return;

    gsap.set(previewEl, {
      xPercent: 12,
      yPercent: -52,
      rotate: -4,
      scale: 0.92,
      opacity: 0,
    });

    quickXRef.current = gsap.quickTo(previewEl, "x", {
      duration: 0.42,
      ease: "power3.out",
    });
    quickYRef.current = gsap.quickTo(previewEl, "y", {
      duration: 0.42,
      ease: "power3.out",
    });
    quickRotRef.current = gsap.quickTo(previewEl, "rotation", {
      duration: 0.55,
      ease: "power2.out",
    });

    return () => {
      gsap.killTweensOf(previewEl);
    };
  }, []);

  // Animate preview card visibility smoothly when hoveredItem toggles
  useEffect(() => {
    const previewEl = previewRef.current;
    if (!previewEl) return;

    if (hoveredItem) {
      gsap.to(previewEl, {
        opacity: 1,
        scale: 1,
        duration: 0.28,
        ease: "power3.out",
        overwrite: "auto",
      });
    } else {
      gsap.to(previewEl, {
        opacity: 0,
        scale: 0.92,
        duration: 0.22,
        ease: "power2.in",
        overwrite: "auto",
      });
    }
  }, [hoveredItem]);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!quickXRef.current || !quickYRef.current || !quickRotRef.current) return;

    const vx = event.clientX - lastXRef.current;
    lastXRef.current = event.clientX;
    // Clamp velocity tilt around base -4deg
    const velocityTilt = Math.max(-6, Math.min(6, vx * 0.16));

    quickXRef.current(event.clientX);
    quickYRef.current(event.clientY);
    quickRotRef.current(-4 + velocityTilt);
  }

  function handleRowEnter(
    item: EditorialRowItem,
    event: React.PointerEvent<HTMLDivElement>,
  ) {
    lastXRef.current = event.clientX;
    quickXRef.current?.(event.clientX);
    quickYRef.current?.(event.clientY);
    setHoveredItem(item);
  }

  if (items.length === 0) {
    return (
      <div className="py-10 text-sm font-mono-code text-[#9CA3AF]">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div
      ref={listRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoveredItem(null)}
      className="relative"
    >
      {/* Floating cursor-following preview card (desktop pointer devices) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block will-change-transform"
      >
        <RowPreviewCard item={hoveredItem} />
      </div>

      <div className="divide-y divide-white/10 border-b border-white/10">
        {items.map((item) => {
          const isExpanded = expandedId === item.id;
          const isActiveHover = hoveredItem?.id === item.id;

          return (
            <div key={item.id} className="group relative">
              {/* Animated hairline top rule */}
              <div
                data-row-line
                className="pointer-events-none absolute top-0 left-0 h-px w-full bg-white/10"
              />

              <div
                data-row-content
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onPointerEnter={(e) => handleRowEnter(item, e)}
                onClick={() =>
                  setExpandedId((prev) => (prev === item.id ? null : item.id))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setExpandedId((prev) => (prev === item.id ? null : item.id));
                  }
                }}
                className={`relative flex cursor-pointer flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7 px-3 -mx-3 rounded-xl transition-colors duration-300 ${
                  isActiveHover ? "bg-white/[0.03]" : "hover:bg-white/[0.025]"
                }`}
              >
                {/* Left column: Crisp title + muted subtitle / tech stack */}
                <div className="space-y-1.5 pr-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        item.accent === "amber"
                          ? "bg-amber-400"
                          : "bg-cyan-400"
                      } ${
                        isActiveHover || isExpanded
                          ? "opacity-100"
                          : "opacity-35 group-hover:opacity-100"
                      }`}
                    />
                    <h3 className="font-display text-lg sm:text-xl md:text-[1.35rem] font-semibold tracking-[-0.015em] text-[#F5F5F5] transition-transform duration-300 group-hover:translate-x-1">
                      {item.title}
                    </h3>
                  </div>

                  <p className="pl-4.5 text-xs sm:text-sm text-[#9CA3AF]">
                    {item.subtitle}
                  </p>
                </div>

                {/* Right column: Date range / Item code + expand chevron */}
                <div className="flex items-center justify-between gap-5 pl-4.5 sm:pl-0 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <div className="font-mono-code text-xs sm:text-sm font-medium tracking-wide text-[#F5F5F5]/90">
                      {item.rightTop}
                    </div>
                    {item.rightBottom && (
                      <div className="mt-0.5 font-mono-code text-[11px] text-[#9CA3AF]">
                        {item.rightBottom}
                      </div>
                    )}
                  </div>

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#9CA3AF] transition duration-300 group-hover:border-cyan-400/40 group-hover:text-[#F5F5F5] ${
                      isExpanded ? "rotate-180 border-cyan-400/50 text-cyan-300" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </div>
              </div>

              {/* Expandable editorial detail panel */}
              {isExpanded && (
                <div className="mb-6 mx-1.5 rounded-xl border border-white/10 bg-[#141414] p-5 sm:p-6">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-start">
                    <div className="md:col-span-2 space-y-3">
                      <p className="text-sm leading-relaxed text-[#F5F5F5]/90">
                        {item.description}
                      </p>

                      {item.highlights && item.highlights.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.highlights.map((hl) => (
                            <span
                              key={hl}
                              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#1C1C1C] px-2.5 py-1 text-xs text-[#9CA3AF]"
                            >
                              <span className="h-1 w-1 rounded-full bg-amber-400" />
                              {hl}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-cyan-400/20 bg-cyan-400/[0.06] px-2.5 py-1 font-mono-code text-[11px] text-cyan-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-[#1C1C1C] p-4">
                      <div className="space-y-2 text-xs">
                        {typeof item.score === "number" && (
                          <div className="flex items-center justify-between">
                            <span className="text-[#9CA3AF]">Quality Score</span>
                            <span className="font-mono-code font-semibold text-cyan-300">
                              {item.score.toFixed(1)}%
                            </span>
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-[#9CA3AF]">Classification</span>
                          <span className="font-mono-code text-[#F5F5F5]">
                            {item.previewLabel}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {item.githubUrl && (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#141414] px-3 py-2 text-xs font-medium text-[#F5F5F5] hover:border-cyan-400/50 transition"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
                            GitHub
                          </a>
                        )}
                        <Link
                          to="/contact"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#F5F5F5] px-3 py-2 text-xs font-semibold text-[#0e0e10] hover:bg-cyan-300 transition"
                        >
                          Inquire
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
