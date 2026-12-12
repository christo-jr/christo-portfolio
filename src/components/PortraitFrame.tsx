import { useState } from "react";
import { ArrowUpRight, MapPin, Terminal } from "lucide-react";

interface PortraitFrameProps {
  imageSrc?: string;
  compact?: boolean;
}

/**
 * Sleek monochrome editorial portrait frame for Adalson Christo.
 * Loads `/profile.jpg` when placed in `public/profile.jpg`, and renders
 * an architectural monochrome monogram fallback otherwise.
 */
export default function PortraitFrame({
  imageSrc = "/profile.jpg",
  compact = false,
}: PortraitFrameProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group relative rounded-2xl border border-white/10 bg-[#141414] p-4 sm:p-5 shadow-2xl">
      {/* Subtle architectural corner registration marks */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-cyan-400/50" />
      <span className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-white/25" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-white/25" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-amber-400/50" />

      {/* Top metadata strip */}
      <div className="mb-3 flex items-center justify-between text-[11px] font-mono-code uppercase tracking-wider text-[#9CA3AF]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          ADALSON.CHRISTO
        </span>
        <span>REV // 2026</span>
      </div>

      {/* Portrait container */}
      <div
        className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#1C1C1C] ${
          compact ? "aspect-[4/4]" : "aspect-[4/4.4]"
        }`}
      >
        {!imageError ? (
          <img
            src={imageSrc}
            alt="Adalson Christo — Frontend & Full-Stack Web Developer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center grayscale contrast-125 brightness-95 transition duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1a1a1d] via-[#141416] to-[#0e0e10] p-6 text-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 35%, rgba(34,211,238,0.18), transparent 60%)",
              }}
            />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-[#141414] shadow-inner">
              <span className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5]">
                AC
              </span>
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#1C1C1C] text-cyan-400">
                <Terminal className="h-3 w-3" />
              </span>
            </div>
            <p className="relative mt-4 font-display text-sm font-semibold tracking-wide text-[#F5F5F5]">
              Adalson Christo
            </p>
            <p className="relative mt-1 font-mono-code text-[11px] text-[#9CA3AF]">
              Drop <code className="text-cyan-300">public/profile.jpg</code> to display portrait
            </p>
          </div>
        )}

        {/* Editorial bottom gradient scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0e0e10]/90 via-[#0e0e10]/40 to-transparent"
        />

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#141414]/85 px-2.5 py-1 font-mono-code text-[11px] text-[#F5F5F5] backdrop-blur">
            <MapPin className="h-3 w-3 text-amber-400" />
            Full-Stack Dev
          </span>
          <a
            href="https://github.com/christo-jr"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#141414]/85 px-2.5 py-1 font-mono-code text-[11px] text-cyan-300 hover:border-cyan-400/50 transition backdrop-blur"
          >
            @christo-jr
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Footer telemetry bar */}
      <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-[#9CA3AF]">
        <span className="font-mono-code text-[11px]">
          REACT · TS · POSTGRESQL
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          OPEN TO BUILD
        </span>
      </div>
    </div>
  );
}
