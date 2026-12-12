import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowUpRight, Cpu, GitBranch, Terminal } from "lucide-react";
import UnicornScene from "../components/UnicornScene";
import PortraitFrame from "../components/PortraitFrame";
import WatermarkHeader from "../components/WatermarkHeader";
import InteractiveEditorialList from "../components/InteractiveEditorialList";
import type { EditorialRowItem } from "../components/RowPreviewCard";
import { experienceItems, type PortfolioItem } from "../data/portfolio";
import { usePortfolioData } from "../hooks/usePortfolioData";

function mapPortfolioToRow(item: PortfolioItem): EditorialRowItem {
  const lowerTitle = item.title.toLowerCase();
  let previewVariant: EditorialRowItem["previewVariant"] = "generic";
  let accent: EditorialRowItem["accent"] = "cyan";

  if (lowerTitle.includes("mediflow")) {
    previewVariant = "mediflow";
    accent = "cyan";
  } else if (lowerTitle.includes("oldschool")) {
    previewVariant = "oldschool";
    accent = "amber";
  } else if (lowerTitle.includes("reactflash")) {
    previewVariant = "reactflash";
    accent = "cyan";
  }

  const trackLabel =
    item.metadata?.track ||
    (lowerTitle.includes("mediflow")
      ? "Collaborative Team Build"
      : lowerTitle.includes("oldschool")
        ? "Classwork / React + TS Module"
        : "Classwork / React State & Storage");

  const previewLabel =
    item.metadata?.badge ||
    (lowerTitle.includes("mediflow")
      ? "FRONTEND ARCHITECTURE"
      : lowerTitle.includes("oldschool")
        ? "CLASSWORK / REACT + TS MODULE"
        : "CLASSWORK / REACT STATE & STORAGE");

  return {
    id: `project-${item.id}`,
    title: item.title,
    subtitle: `${item.techStack.join(" · ")} — ${trackLabel}`,
    rightTop: item.itemCode,
    rightBottom: item.metadata?.period || item.publishedDate,
    description: item.description,
    tags: item.techStack,
    accent,
    previewVariant,
    previewLabel,
    highlights: item.metadata?.highlights,
    githubUrl: item.metadata?.githubUrl,
    score: item.performanceScore,
  };
}

export default function Home() {
  const { items } = usePortfolioData();
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const reveals = hero.querySelectorAll<HTMLElement>("[data-hero-reveal]");
      const cards = hero.querySelectorAll<HTMLElement>("[data-hero-card]");
      const line = hero.querySelector<HTMLElement>("[data-hero-line]");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        reveals,
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
      )
        .fromTo(
          cards,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.12 },
          "-=0.55",
        )
        .fromTo(
          line,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.8, ease: "power2.inOut" },
          "-=0.45",
        );
    }, hero);

    return () => {
      ctx.revert();
    };
  }, []);

  const projectRows = useMemo<EditorialRowItem[]>(
    () => items.map(mapPortfolioToRow),
    [items],
  );

  const experienceRows = useMemo<EditorialRowItem[]>(
    () =>
      experienceItems.map((exp, idx) => ({
        id: exp.id,
        title: exp.role,
        subtitle: `${exp.organization} · ${exp.stack.join(" · ")}`,
        rightTop: exp.period,
        rightBottom: exp.code,
        description: exp.summary,
        tags: exp.stack,
        accent: exp.accent,
        previewVariant:
          idx === 1
            ? "mediflow"
            : idx === 2
              ? "oldschool"
              : idx === 3
                ? "reactflash"
                : "fullstack",
        previewLabel: exp.previewTag,
        githubUrl: "https://github.com/christo-jr",
      })),
    [],
  );

  return (
    <div className="relative">
      {/* Full-bleed atmospheric Unicorn / Three.js WebGL Hero Backdrop */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/10"
      >
        <UnicornScene className="absolute inset-0 h-full w-full" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-7 space-y-6">
              <div data-hero-card className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#141414]/90 px-3.5 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#9CA3AF]">
                  ECE Undergraduate &amp; Full-Stack Web Developer
                </span>
              </div>

              <div className="space-y-1">
                <div className="reveal-mask">
                  <h1
                    data-hero-reveal
                    className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.03] text-[#F5F5F5]"
                  >
                    Adalson Christo —
                  </h1>
                </div>
                <div className="reveal-mask">
                  <p
                    data-hero-reveal
                    className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#F5F5F5]/85"
                  >
                    Crafting <span className="text-cyan-300">React</span> &amp;{" "}
                    <span className="text-amber-300">TypeScript</span> systems.
                  </p>
                </div>
              </div>

              <p
                data-hero-card
                className="max-w-xl text-sm sm:text-base leading-relaxed text-[#9CA3AF]"
              >
                Pursuing{" "}
                <span className="text-[#F5F5F5]">
                  B.E. Electronics and Communication Engineering (ECE)
                </span>{" "}
                at{" "}
                <span className="text-[#F5F5F5]">
                  Sathyabama Institute of Science and Technology, Chennai
                </span>
                . Building dark-editorial interfaces and full-stack platforms
                with React, TypeScript, Node.js, PostgreSQL, Java, and Python —
                featuring <span className="text-[#F5F5F5]">MediFlow</span>,{" "}
                <span className="text-[#F5F5F5]">OldSchool</span>, and{" "}
                <span className="text-[#F5F5F5]">reactflash-user</span>.
              </p>

              <div data-hero-card className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F5F5F5] hover:bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-[#0e0e10] transition"
                >
                  Explore Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#141414]/90 hover:border-amber-400/50 px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition backdrop-blur"
                >
                  Builds &amp; Modules
                </Link>
                <a
                  href="https://github.com/christo-jr"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#141414]/70 hover:border-cyan-400/40 px-4 py-2.5 font-mono-code text-xs text-[#9CA3AF] hover:text-[#F5F5F5] transition"
                >
                  <GitBranch className="h-3.5 w-3.5 text-cyan-400" />
                  github.com/christo-jr
                </a>
              </div>

              {/* Minimalist telemetry hairline row */}
              <div data-hero-line className="pt-4">
                <div className="hairline-divider mb-4" />
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                      Featured Builds
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold text-[#F5F5F5]">
                      {items.length}+ Live
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                      Core Stack
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold text-cyan-300">
                      TS · Java · Python
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                      Discipline
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 font-display text-sm sm:text-base font-semibold text-[#F5F5F5]">
                      <Cpu className="h-3.5 w-3.5 text-amber-400" />
                      <span>ECE &amp; Full-Stack</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Monochrome Editorial Portrait Frame */}
            <div data-hero-card className="lg:col-span-5">
              <PortraitFrame />
            </div>
          </div>
        </div>
      </section>

      {/* /PROJECTS Section — Oversized watermark + interactive GSAP row list */}
      <section id="projects" className="mx-auto max-w-6xl px-6 pb-12">
        <WatermarkHeader
          watermark="PROJECTS"
          label="PROJECTS"
          metric={`${items.length}+ Featured Builds`}
          subtitle="Selected Engineering Builds"
        />

        <div className="mb-4 flex items-center justify-between text-xs font-mono-code text-[#9CA3AF]">
          <span className="inline-flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-cyan-400" />
            Hover any row for floating preview · Click to expand architecture
          </span>
          <span className="hidden sm:inline text-white/40">
            PRT-000001 — PRT-00000{items.length}
          </span>
        </div>

        <InteractiveEditorialList items={projectRows} />
      </section>

      {/* /EXPERIENCE Section — Oversized watermark + interactive GSAP row list */}
      <section id="experience" className="mx-auto max-w-6xl px-6 pb-20">
        <WatermarkHeader
          watermark="EXPERIENCE"
          label="EXPERIENCE"
          metric="Full-Stack Developer"
          subtitle="Frontend Systems & PostgreSQL APIs"
        />

        <InteractiveEditorialList items={experienceRows} />

        {/* Subtle bottom CTA strip */}
        <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#141414] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="space-y-1.5">
            <span className="font-mono-code text-[11px] uppercase tracking-widest text-amber-300">
              // Next Step
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F5F5]">
              Ready to collaborate on a React or Full-Stack build?
            </h3>
            <p className="text-sm text-[#9CA3AF]">
              Explore my full-stack project builds and TypeScript practice modules or reach out directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/services"
              className="rounded-lg border border-white/15 bg-[#1C1C1C] hover:border-cyan-400/50 px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition"
            >
              View Builds &amp; Modules
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5F5F5] hover:bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-[#0e0e10] transition"
            >
              Start Conversation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
