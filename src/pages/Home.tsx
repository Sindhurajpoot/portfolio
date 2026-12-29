import { useState } from "react";
import { ArrowRight, Briefcase, Award } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero/hero";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import ProjectDemoModal from "../components/ProjectDemoModal/ProjectDemoModal";
import PageLayout from "../layouts/PageLayout";
import { projects, type ProjectItem } from "../data/projects";
import { experiences } from "../data/profile";
import { achievements } from "../data/research";

export default function Home() {
  const [activeDemo, setActiveDemo] = useState<ProjectItem | null>(null);
  const flagshipProjects = projects.slice(0, 3);

  return (
    <PageLayout>
      <Hero onOpenFeaturedDemo={() => setActiveDemo(projects[0])} />

      {/* Featured Projects & Interactive Demos */}
      <section className="section-shell mt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
              Selected Work & Live Demos
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-slate-900 mt-2">
              Featured Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e3a8a] hover:text-[#1d4ed8] transition"
          >
            View all {projects.length} projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-6">
          <ProjectCard project={flagshipProjects[0]} onOpenDemo={setActiveDemo} />
          <div className="grid md:grid-cols-2 gap-6">
            {flagshipProjects.slice(1).map((project) => (
              <ProjectCard key={project.id} project={project} onOpenDemo={setActiveDemo} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Snapshot */}
      <section className="section-shell mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#1e3a8a]">
              Internships
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-slate-900 mt-2">
              Experience Highlights
            </h2>
          </div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e3a8a] hover:text-[#1d4ed8] transition"
          >
            Full timeline
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="editorial-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="p-2 rounded-xl bg-[#eff6ff] text-[#1e3a8a]">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-mono text-slate-500">{exp.period}</span>
                </div>
                <h3 className="text-lg font-bold font-display text-slate-900 leading-snug">
                  {exp.role}
                </h3>
                <p className="text-xs font-medium text-[#0f766e] mt-1">{exp.company}</p>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  {exp.highlights[0]}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-slate-100">
                {exp.tech.slice(0, 4).map((t) => (
                  <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Strip */}
      <section className="section-shell mt-24">
        <div className="editorial-card rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-white via-[#eff6ff]/40 to-[#f0fdfa]/50">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#b45309] mb-3">
            <Award className="w-4 h-4" />
            Recognition
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mb-6">
            Fellowships & National Hackathons
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.slice(0, 3).map((a) => (
              <div key={a.title} className="rounded-2xl bg-white border border-slate-200 p-5">
                <span className="text-xs font-mono font-bold text-[#1e3a8a]">{a.metric}</span>
                <h3 className="text-base font-bold font-display text-slate-900 mt-1">{a.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectDemoModal project={activeDemo} onClose={() => setActiveDemo(null)} />
    </PageLayout>
  );
}
