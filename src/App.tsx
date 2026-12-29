import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Aurora from "./components/Background/Aurora";
import ScrollControls from "./components/ScrollControls/ScrollControls";
import CommandPalette from "./components/CommandPalette/CommandPalette";
import ResumeModal from "./components/ResumeModal/ResumeModal";
import AskAssistant from "./components/AskAssistant/AskAssistant";
import ProjectDemoModal from "./components/ProjectDemoModal/ProjectDemoModal";
import type { ProjectItem } from "./data/projects";

import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Research from "./pages/Research";
import Contact from "./pages/Contact";

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/research" element={<Research />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("portfolio-theme") === "dark";
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [globalDemo, setGlobalDemo] = useState<ProjectItem | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <BrowserRouter>
      <Aurora />
      <ScrollControls />
      <Toaster position="bottom-right" />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <AnimatedRoutes />
      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenDemo={(project) => setGlobalDemo(project)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <ProjectDemoModal project={globalDemo} onClose={() => setGlobalDemo(null)} />

      <AskAssistant
        onOpenDemo={(project) => setGlobalDemo(project)}
        onOpenResume={() => setResumeOpen(true)}
      />
    </BrowserRouter>
  );
}
