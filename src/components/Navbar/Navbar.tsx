import { useState } from "react";
import { Menu, X, FileText, Moon, Search, Sun } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { title: "Home", path: "/" },
  { title: "About", path: "/about" },
  { title: "Experience", path: "/experience" },
  { title: "Projects", path: "/projects" },
  { title: "Skills", path: "/skills" },
  { title: "Research", path: "/research" },
  { title: "Contact", path: "/contact" },
];

interface Props {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onOpenResume: () => void;
}

export default function Navbar({
  isDark,
  onToggleTheme,
  onOpenPalette,
  onOpenResume,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl">
      <div className="rounded-2xl border border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.06)] px-4 sm:px-5 h-16 flex items-center justify-between gap-2">
        {/* Monogram / Logo */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 rounded-lg bg-[#1e3a8a] text-white font-display font-bold text-sm flex items-center justify-center shadow-sm group-hover:bg-[#1d4ed8] transition">
            SK
          </span>
          <span className="font-display font-bold text-lg text-slate-900 tracking-tight">
            Sindhu<span className="text-[#0f766e]">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.title}
                to={item.path}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition ${
                  active
                    ? "bg-[#eff6ff] text-[#1e3a8a]"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900 hover:border-slate-300 text-xs font-medium transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-[#1e3a8a] hover:border-slate-300 transition cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#1e3a8a] hover:bg-[#1d4ed8] text-white text-sm font-semibold px-3.5 py-2 rounded-xl shadow-sm transition cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            Resume
          </button>

          <button
            onClick={() => setIsOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-2 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 flex flex-col gap-1"
          >
            {navLinks.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? "bg-[#eff6ff] text-[#1e3a8a]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenPalette();
                }}
                className="inline-flex items-center justify-center gap-1.5 border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold py-2.5 rounded-xl cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                Quick Search
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume();
                }}
                className="inline-flex items-center justify-center gap-1.5 bg-[#1e3a8a] text-white text-xs font-semibold py-2.5 rounded-xl cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
