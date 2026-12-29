import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, User, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

interface Props {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenPalette: () => void;
  onOpenDeveloper: () => void;
}

export default function GojoNavbar({
  activeSection,
  onNavigate,
  onOpenPalette,
  onOpenDeveloper,
}: Props) {
  const [open, setOpen] = useState(false);

  const handleNav = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="rounded-2xl border border-[#00c8ff]/20 bg-[#050510]/78 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.65)] px-4 sm:px-5 h-16 flex items-center justify-between gap-2">
        {/* Brand */}
        <button
          onClick={() => handleNav("home")}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563eb] via-[#00c8ff] to-[#7c3aed] p-[1px] flex items-center justify-center">
            <span className="w-full h-full rounded-[7px] bg-[#080d24] flex items-center justify-center font-display font-bold text-xs text-[#f8fafc] group-hover:text-[#00c8ff] transition">
              ∞
            </span>
          </span>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#f8fafc]">
            SINDHU<span className="text-[#00c8ff]">.</span>
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition cursor-pointer ${
                  active
                    ? "text-[#00c8ff] bg-[#00c8ff]/10"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#00c8ff] to-[#a855f7]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            aria-label="Quick search command palette"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:border-[#00c8ff]/50 text-xs transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="text-[10px] font-mono text-slate-400">Ctrl K</kbd>
          </button>

          <button
            onClick={onOpenDeveloper}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl btn-hollow-purple text-white text-xs font-semibold tracking-wide cursor-pointer"
          >
            <User className="w-3.5 h-3.5" />
            Meet Developer
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-2 rounded-xl border border-white/15 text-slate-200 hover:border-[#00c8ff]/50 transition cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden mt-2 rounded-2xl border border-[#00c8ff]/25 bg-[#080d24]/95 backdrop-blur-2xl shadow-2xl p-4"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3 py-2.5 rounded-xl text-left text-xs font-medium transition cursor-pointer ${
                    activeSection === item.id
                      ? "bg-[#00c8ff]/15 text-[#00c8ff] border border-[#00c8ff]/35"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setOpen(false);
                onOpenDeveloper();
              }}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl btn-hollow-purple text-white text-xs font-semibold cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              Meet the Developer
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
