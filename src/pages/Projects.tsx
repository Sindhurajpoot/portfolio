import { useState } from "react";
import { Sparkles } from "lucide-react";
import PageLayout from "../layouts/PageLayout";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import ProjectDemoModal from "../components/ProjectDemoModal/ProjectDemoModal";
import { projects, type ProjectItem } from "../data/projects";

const FILTERS = ["All", "AI / GenAI", "Computer Vision", "Full-Stack", "Data & Cloud"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [activeDemo, setActiveDemo] = useState<ProjectItem | null>(null);

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const featured = filter === "All" ? visible.find((p) => p.featured) : undefined;
  const gridProjects = featured ? visible.filter((p) => p.id !== featured.id) : visible;

  return (
    <PageLayout>
      <section className="section-shell pt-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
              Projects & Interactive Demos
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold font-display text-slate-900 mt-3">
              Built End to End
            </h1>
            <p className="text-slate-600 mt-4 max-w-2xl leading-relaxed">
              Every project includes an interactive demo preview—explore the Multi-Agent RAG
              pipeline, autonomous drone landing simulation, code judge, health risk triage, and more.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#0f766e] bg-teal-50 border border-teal-200 px-3.5 py-2 rounded-xl self-start">
            <Sparkles className="w-4 h-4" />
            Click “Interactive Demo” on any card
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mt-8">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                filter === cat
                  ? "bg-[#1e3a8a] text-white border-[#1e3a8a] shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Project */}
        {featured && (
          <div className="mt-10">
            <ProjectCard project={featured} onOpenDemo={setActiveDemo} />
          </div>
        )}

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {gridProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenDemo={setActiveDemo} />
          ))}
        </div>
      </section>

      <ProjectDemoModal project={activeDemo} onClose={() => setActiveDemo(null)} />
    </PageLayout>
  );
}
