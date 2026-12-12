import { Link, NavLink, Outlet } from "react-router-dom";
import { ArrowUpRight, LockKeyhole } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Builds" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e10] text-[#F5F5F5]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0e0e10]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="group flex items-center gap-2.5 font-display text-base sm:text-lg font-semibold tracking-tight text-[#F5F5F5]"
          >
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-transform group-hover:scale-125" />
            <span>christo</span>
            <span className="font-mono-code text-xs text-[#9CA3AF]">
              /portfolio
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "font-mono-code text-xs uppercase tracking-wider text-cyan-300"
                    : "font-mono-code text-xs uppercase tracking-wider text-[#9CA3AF] hover:text-[#F5F5F5] transition"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F5F5] hover:bg-cyan-300 px-3.5 py-2 text-xs font-semibold text-[#0e0e10] transition"
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#141414] hover:border-amber-400/50 px-3 py-2 font-mono-code text-xs text-[#9CA3AF] hover:text-[#F5F5F5] transition"
            >
              <LockKeyhole className="h-3.5 w-3.5 text-amber-400" />
              <span>Admin</span>
            </Link>
          </div>
        </div>

        {/* Mobile quick nav */}
        <nav className="flex md:hidden items-center justify-around border-t border-white/10 px-4 py-2.5 text-xs font-mono-code uppercase tracking-wider">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                isActive ? "text-cyan-300" : "text-[#9CA3AF]"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-[#0e0e10] px-6 py-7">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2 font-mono-code">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>
              Built by <span className="text-[#F5F5F5]">Adalson Christo</span> ·
              React + TypeScript + PostgreSQL
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-mono-code">
            <a
              href="mailto:christoadalson@gmail.com"
              className="text-amber-300 hover:underline inline-flex items-center gap-1"
            >
              christoadalson@gmail.com
            </a>
            <a
              href="https://github.com/christo-jr"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-300 hover:underline inline-flex items-center gap-1"
            >
              github.com/christo-jr
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <Link to="/services" className="hover:text-[#F5F5F5] transition">
              /services
            </Link>
            <Link to="/about" className="hover:text-[#F5F5F5] transition">
              /about
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
