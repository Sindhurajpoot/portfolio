import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import "./App.css";

import GojoNavbar from "./components/Gojo/GojoNavbar";
import ChapterIntro from "./components/Gojo/ChapterIntro";
import ChapterBattle from "./components/Gojo/ChapterBattle";
import ChapterDomain from "./components/Gojo/ChapterDomain";
import InfinityLoader from "./components/Gojo/InfinityLoader";
import MeetDeveloperModal from "./components/MeetDeveloperModal/MeetDeveloperModal";
import ProjectDemoModal from "./components/ProjectDemoModal/ProjectDemoModal";
import ResumeModal from "./components/ResumeModal/ResumeModal";
import CommandPalette from "./components/CommandPalette/CommandPalette";
import AskAssistant from "./components/AskAssistant/AskAssistant";
import ScrollControls from "./components/ScrollControls/ScrollControls";
import type { ProjectItem } from "./data/projects";
import { profile } from "./data/profile";

const SECTION_IDS = [
  "home",
  "battle",
  "about",
  "skills",
  "experience",
  "projects",
  "achievements",
  "education",
  "contact",
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [showLoader, setShowLoader] = useState(true);
  const [developerOpen, setDeveloperOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowLoader(false), 1350);
    return () => clearTimeout(t);
  }, []);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState<ProjectItem | null>(null);

  const navigateTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-screen bg-[#050510] text-[#f8fafc] selection:bg-[#7c3aed] selection:text-white">
          {showLoader && <InfinityLoader />}
          <ScrollControls />
          <Toaster position="bottom-right" />

          <GojoNavbar
            activeSection={activeSection}
            onNavigate={navigateTo}
            onOpenPalette={() => setPaletteOpen(true)}
            onOpenDeveloper={() => setDeveloperOpen(true)}
          />

          <main>
            <ChapterIntro
              onNavigate={navigateTo}
              onOpenDeveloper={() => setDeveloperOpen(true)}
            />
            <ChapterBattle onContinue={() => navigateTo("about")} />
            <ChapterDomain
              onOpenDemo={(project) => setActiveDemo(project)}
              onOpenResume={() => setResumeOpen(true)}
              onOpenDeveloper={() => setDeveloperOpen(true)}
            />
          </main>

          <footer className="border-t border-white/10 bg-[#050510] py-10 text-center">
            <p className="text-xs font-mono text-slate-400">
              © 2026 {profile.name} · {profile.email} · {profile.location}
            </p>
            <p className="text-[11px] font-mono text-slate-500 mt-1.5">
              “Exploring Intelligence Beyond Limits.”
            </p>
          </footer>

          {/* Separate Meet the Developer Personal Reveal */}
          <MeetDeveloperModal
            open={developerOpen}
            onClose={() => setDeveloperOpen(false)}
          />

          {/* Interactive Project Demo Modal (preserved) */}
          <ProjectDemoModal
            project={activeDemo}
            onClose={() => setActiveDemo(null)}
          />

          {/* Inline Resume PDF Preview Modal (preserved) */}
          <ResumeModal
            open={resumeOpen}
            onClose={() => setResumeOpen(false)}
          />

          {/* Command Palette Ctrl+K (preserved) */}
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            isDark={true}
            onToggleTheme={() => setDeveloperOpen(true)}
            onOpenDemo={(project) => setActiveDemo(project)}
            onOpenResume={() => setResumeOpen(true)}
            onNavigateSection={navigateTo}
          />

          {/* Floating Ask Portfolio AI Assistant (preserved) */}
          <AskAssistant
            onOpenDemo={(project) => setActiveDemo(project)}
            onOpenResume={() => setResumeOpen(true)}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
