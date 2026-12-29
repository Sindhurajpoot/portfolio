import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, GitBranch, Sparkles, X } from "lucide-react";
import type { ProjectItem } from "../../data/projects";
import {
  DroneDemo,
  EmotionDemo,
  HealthGuardianDemo,
  JobTrackerDemo,
  KabadiwalaDemo,
  OnlineJudgeDemo,
  RagDemo,
} from "./demos/ProjectDemos";

interface Props {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDemoModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const renderDemo = (p: ProjectItem) => {
    switch (p.demoKind) {
      case "rag":
        return <RagDemo />;
      case "drone":
        return <DroneDemo />;
      case "online-judge":
        return <OnlineJudgeDemo />;
      case "health":
        return <HealthGuardianDemo />;
      case "emotion":
        return <EmotionDemo />;
      case "job-tracker":
        return <JobTrackerDemo />;
      case "kabadiwala":
        return <KabadiwalaDemo />;
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0f766e] bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full mb-2">
                  <Sparkles className="w-3 h-3" />
                  Interactive Project Demo
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 leading-tight">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">{project.subtitle}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close demo"
                className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Demo body */}
            <div className="p-6 space-y-6">
              {renderDemo(project)}

              {/* Tech + highlights */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition"
                  >
                    <GitBranch className="w-4 h-4" />
                    View Source on GitHub
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f766e] text-white text-xs font-semibold hover:bg-teal-800 transition"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open Live Deployment
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
