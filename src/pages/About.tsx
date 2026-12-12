import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import WatermarkHeader from "../components/WatermarkHeader";
import PortraitFrame from "../components/PortraitFrame";

const skillGroups = [
  {
    code: "01",
    title: "Frontend & UI",
    icon: Code2,
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "CSS (index.css)",
      "localStorage",
      "Vite",
      "GSAP",
      "Three.js",
    ],
  },
  {
    code: "02",
    title: "Routing & Motion",
    icon: Layers,
    items: [
      "React Router",
      "ScrollTrigger",
      "WebGL Shaders",
      "Unicorn Studio",
      "Responsive Grids",
      "Dark Editorial UI",
    ],
  },
  {
    code: "03",
    title: "Backend, Languages & Database",
    icon: Database,
    items: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Java",
      "Python",
      "pgAdmin 4",
      "REST APIs",
      "Git & GitHub",
    ],
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 space-y-12">
      <WatermarkHeader
        watermark="ABOUT"
        label="ABOUT"
        metric="ECE Undergraduate · Full-Stack"
        subtitle="Sathyabama Institute of Science and Technology, Chennai"
        immediate
      />

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#141414] p-7 sm:p-10 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            ECE Undergraduate &amp; Full-Stack Web Developer
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
            Building clean React interfaces backed by real data models.
          </h1>

          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            I am{" "}
            <span className="text-[#F5F5F5] font-medium">Adalson Christo</span>,
            an{" "}
            <span className="text-[#F5F5F5] font-medium">
              ECE Undergraduate &amp; Full-Stack Web Developer
            </span>{" "}
            pursuing{" "}
            <span className="text-cyan-300 font-medium">
              B.E. Electronics and Communication Engineering (ECE)
            </span>{" "}
            at{" "}
            <span className="text-[#F5F5F5] font-medium">
              Sathyabama Institute of Science and Technology, Chennai
            </span>
            .
          </p>

          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Skilled in{" "}
            <span className="text-[#F5F5F5]">
              React, TypeScript, Node.js, PostgreSQL, Java, and Python
            </span>
            , I build interactive web applications including{" "}
            <span className="text-cyan-300 font-medium">
              MediFlow Healthcare Portal
            </span>
            ,{" "}
            <span className="text-amber-300 font-medium">
              OldSchool Multi-Page App
            </span>
            , and{" "}
            <span className="text-[#F5F5F5] font-medium">
              reactflash-user Interactive Quiz App
            </span>
            .
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <a
              href="https://github.com/christo-jr"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#1C1C1C] hover:border-cyan-400/50 px-4 py-2.5 font-mono-code text-xs text-cyan-300 transition"
            >
              <GitBranch className="h-4 w-4" />
              github.com/christo-jr
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F5F5] hover:bg-cyan-300 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0e0e10] transition"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <PortraitFrame compact />
        </div>
      </section>

      {/* Education Section */}
      <section className="rounded-2xl border border-white/10 bg-[#141414] p-7 sm:p-8 space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
              Education
            </h2>
          </div>
          <span className="font-mono-code text-xs uppercase tracking-wider text-[#9CA3AF]">
            Academic Background
          </span>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between rounded-xl border border-white/10 bg-[#1C1C1C] p-5 sm:p-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Undergraduate Degree
            </div>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F5F5]">
              B.E. Electronics and Communication Engineering (ECE)
            </h3>
            <p className="text-sm text-[#9CA3AF]">
              Sathyabama Institute of Science and Technology, Chennai
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#141414] px-3 py-1.5 font-mono-code text-xs text-[#9CA3AF]">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              Chennai, India
            </span>
            <span className="rounded-md border border-cyan-400/25 bg-cyan-400/[0.07] px-3 py-1.5 font-mono-code text-xs text-cyan-300">
              ECE · Full-Stack, Java &amp; Python
            </span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-[#141414] p-6 space-y-5 hover:border-white/20 transition"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-cyan-400" />
                  <h2 className="font-display text-base font-semibold text-[#F5F5F5]">
                    {group.title}
                  </h2>
                </div>
                <span className="font-mono-code text-xs text-[#9CA3AF]">
                  {group.code}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-[#1C1C1C] px-2.5 py-1 font-mono-code text-[11px] text-[#F5F5F5]/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
