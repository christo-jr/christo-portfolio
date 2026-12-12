import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface WatermarkHeaderProps {
  watermark: string;
  label: string;
  metric: string;
  subtitle?: string;
  immediate?: boolean;
}

/**
 * Signature oversized editorial watermark header layered behind a sharp `/SECTION`
 * foreground label and right-aligned metric, with GSAP masked text reveal and hairline draw.
 */
export default function WatermarkHeader({
  watermark,
  label,
  metric,
  subtitle,
  immediate = false,
}: WatermarkHeaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLHeadingElement | null>(null);
  const metricRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline(
        immediate
          ? { defaults: { ease: "power3.out" } }
          : {
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: root,
                start: "top 86%",
                once: true,
              },
            },
      );

      tl.fromTo(
        watermarkRef.current,
        { yPercent: 35, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9 },
      )
        .fromTo(
          labelRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65 },
          "-=0.65",
        )
        .fromTo(
          metricRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.5",
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.85, ease: "power2.inOut" },
          "-=0.45",
        );
    }, root);

    return () => {
      ctx.revert();
    };
  }, [immediate]);

  return (
    <div ref={rootRef} className="relative pt-10 pb-6 sm:pt-14 sm:pb-7">
      {/* Oversized low-opacity watermark behind foreground label */}
      <div className="reveal-mask pointer-events-none select-none overflow-hidden">
        <span
          ref={watermarkRef}
          aria-hidden="true"
          className="font-display block text-[3.5rem] sm:text-[5.5rem] md:text-[7.25rem] lg:text-[8.5rem] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-white/[0.065]"
        >
          {watermark}
        </span>
      </div>

      {/* Foreground sharp /SECTION label & right-aligned summary metric */}
      <div className="relative z-10 -mt-5 sm:-mt-8 md:-mt-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="reveal-mask">
          <h2
            ref={labelRef}
            className="font-display flex items-center gap-1.5 text-xl sm:text-2xl md:text-[1.75rem] font-semibold tracking-[-0.02em] text-[#F5F5F5]"
          >
            <span className="text-cyan-400 font-mono-code">/</span>
            <span>{label}</span>
          </h2>
        </div>

        <div
          ref={metricRef}
          className="flex items-center gap-3 text-xs sm:text-sm font-mono-code text-[#9CA3AF]"
        >
          {subtitle && (
            <span className="hidden md:inline text-white/40">{subtitle}</span>
          )}
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414]/90 px-3 py-1 text-[#F5F5F5]">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            {metric}
          </span>
        </div>
      </div>

      {/* Animated hairline divider */}
      <div
        ref={lineRef}
        className="mt-5 h-px w-full bg-white/10"
      />
    </div>
  );
}
