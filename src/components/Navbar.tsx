import Link from "next/link";
import content from "@/data/content.json";

export default function Navbar() {
  const navItems = ["Mission", "Research", "Projects", "Team"];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#090D16]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 text-sm font-black text-slate-950">
              N
            </div>
            <span className="text-sm font-bold tracking-tight text-white">
              Nexus <span className="text-cyan-400">R&D</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-400"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <Link
            href="#contact"
            className="rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-300"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </header>
  );
}
