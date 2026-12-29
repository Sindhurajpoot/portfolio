import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Download,
  FileText,
  Play,
  Search,
  Sun,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { projects, type ProjectItem } from "../../data/projects";
import { profile } from "../../data/profile";

interface Props {
  open: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenDemo: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onNavigateSection?: (id: string) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: typeof ArrowRight;
  action: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onToggleTheme,
  onOpenDemo,
  onOpenResume,
  onNavigateSection,
}: Props) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const go = (id: string, route: string) => {
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      navigate(route);
    }
  };

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      { id: "nav-home", group: "Navigate", label: "Chapter I · Home", hint: "#home", icon: ArrowRight, action: () => go("home", "/") },
      { id: "nav-battle", group: "Navigate", label: "Chapter II · Blue vs Purple", hint: "#battle", icon: ArrowRight, action: () => go("battle", "/") },
      { id: "nav-about", group: "Navigate", label: "About Me", hint: "#about", icon: ArrowRight, action: () => go("about", "/about") },
      { id: "nav-skills", group: "Navigate", label: "Skills & Tech Stack", hint: "#skills", icon: ArrowRight, action: () => go("skills", "/skills") },
      { id: "nav-exp", group: "Navigate", label: "Experience Timeline", hint: "#experience", icon: ArrowRight, action: () => go("experience", "/experience") },
      { id: "nav-proj", group: "Navigate", label: "Projects & Demos", hint: "#projects", icon: ArrowRight, action: () => go("projects", "/projects") },
      { id: "nav-ach", group: "Navigate", label: "Achievements & Certifications", hint: "#achievements", icon: ArrowRight, action: () => go("achievements", "/research") },
      { id: "nav-edu", group: "Navigate", label: "Education", hint: "#education", icon: ArrowRight, action: () => go("education", "/about") },
      { id: "nav-research", group: "Navigate", label: "Research & Open Source", hint: "#research", icon: ArrowRight, action: () => go("research", "/research") },
      { id: "nav-contact", group: "Navigate", label: "Contact", hint: "#contact", icon: ArrowRight, action: () => go("contact", "/contact") },
    ];

    const demoItems: CommandItem[] = projects.map((p) => ({
      id: `demo-${p.slug}`,
      group: "Interactive Demos",
      label: `Demo: ${p.title}`,
      hint: p.category,
      icon: Play,
      action: () => onOpenDemo(p),
    }));

    const quickItems: CommandItem[] = [
      {
        id: "act-resume-preview",
        group: "Actions",
        label: "Preview Resume PDF",
        hint: "Modal viewer",
        icon: FileText,
        action: onOpenResume,
      },
      {
        id: "act-resume-download",
        group: "Actions",
        label: "Download Resume PDF",
        hint: "resume.pdf",
        icon: Download,
        action: () => {
          const a = document.createElement("a");
          a.href = "/resume.pdf";
          a.download = "Sindhu_Kumari_Resume.pdf";
          a.click();
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: "Copy Email Address",
        hint: profile.email,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(profile.email);
          toast.success(`Copied ${profile.email}`);
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: "Meet the Developer (Personal Profile)",
        hint: "Reveal photo",
        icon: Sun,
        action: onToggleTheme,
      },
    ];

    return [...quickItems, ...demoItems, ...navItems];
  }, [onNavigateSection, navigate, onOpenDemo, onOpenResume, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-slate-950/55 backdrop-blur-sm flex items-start justify-center pt-[12vh] p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to page, launch a project demo, or run an action..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
              <kbd className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[380px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-8">
                  No matching commands for “{query}”.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#eff6ff] transition cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="p-1.5 rounded-lg bg-slate-100 text-slate-600 group-hover:bg-[#1e3a8a] group-hover:text-white transition">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{item.label}</p>
                          <p className="text-[10px] font-mono text-slate-400">{item.group}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 shrink-0">{item.hint}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
