import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Play } from "lucide-react";
import type { ProjectItem } from "../../data/projects";

interface Props {
  project: ProjectItem;
  onOpenDemo: (project: ProjectItem) => void;
}

const categoryStyle: Record<ProjectItem["category"], string> = {
  "AI / GenAI": "bg-teal-50 text-teal-800 border-teal-200",
  "Computer Vision": "bg-blue-50 text-[#1e3a8a] border-blue-200",
  "Full-Stack": "bg-indigo-50 text-indigo-800 border-indigo-200",
  "Data & Cloud": "bg-amber-50 text-amber-800 border-amber-200",
};

export default function ProjectCard({ project, onOpenDemo }: Props) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={`editorial-card rounded-3xl overflow-hidden flex flex-col ${
        project.featured ? "lg:grid lg:grid-cols-[1.05fr_1fr]" : ""
      }`}
    >
      {/* Visual Preview Header */}
      <div className="relative bg-slate-100 overflow-hidden border-b lg:border-b-0 border-slate-200 flex items-center justify-center min-h-[210px]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className={`w-full object-cover ${
              project.featured ? "h-full min-h-[300px]" : "h-52"
            }`}
          />
        ) : (
          <div className="w-full h-full min-h-[210px] p-6 flex flex-col justify-between bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#1e3a8a] text-white">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                {project.category}
              </span>
              <span className="text-[11px] font-mono text-teal-300">{project.status}</span>
            </div>
            <div className="my-4">
              <p className="text-xs font-mono text-blue-200/90 mb-1">Interactive Blueprint</p>
              <p className="text-2xl font-display font-bold leading-tight">{project.title}</p>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
              <span>{project.metrics}</span>
              <button
                onClick={() => onOpenDemo(project)}
                className="inline-flex items-center gap-1.5 text-teal-300 hover:text-white transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                Launch Demo
              </button>
            </div>
          </div>
        )}

        {/* Top badges on image cards */}
        {project.image && (
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm bg-white/90 ${
                categoryStyle[project.category]
              }`}
            >
              {project.category}
            </span>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-900/80 text-white backdrop-blur-sm">
              {project.metrics}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {project.featured && (
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#eff6ff] text-[#1e3a8a] border border-blue-200">
                Featured
              </span>
            )}
            <span className="text-xs font-medium text-slate-500">{project.status}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 leading-snug">
            {project.title}
          </h3>

          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 mt-6 pt-5 border-t border-slate-100">
          <button
            onClick={() => onOpenDemo(project)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1e3a8a] hover:bg-[#1d4ed8] text-white text-xs font-semibold transition shadow-sm cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            Interactive Demo
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0f766e] hover:bg-teal-800 text-white text-xs font-semibold transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Site
            </a>
          )}

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
          >
            <GitBranch className="w-3.5 h-3.5" />
            Code
          </a>
        </div>
      </div>
    </motion.article>
  );
}
