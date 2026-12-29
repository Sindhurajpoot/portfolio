import PageLayout from "../layouts/PageLayout";
import { skillCategories, type SkillCategory } from "../data/skills";

const pillColors: Record<SkillCategory["accent"], string> = {
  blue: "bg-blue-50 text-[#1e3a8a] border-blue-200",
  teal: "bg-teal-50 text-[#0f766e] border-teal-200",
  indigo: "bg-indigo-50 text-indigo-800 border-indigo-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
};

const barColors: Record<SkillCategory["accent"], string> = {
  blue: "bg-[#1e3a8a]",
  teal: "bg-[#0f766e]",
  indigo: "bg-indigo-700",
  slate: "bg-slate-700",
  amber: "bg-amber-600",
};

export default function Skills() {
  return (
    <PageLayout>
      <section className="section-shell pt-8">
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#1e3a8a]">
          Capabilities
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold font-display text-slate-900 mt-3">
          Skills & Technologies
        </h1>
        <p className="text-slate-600 mt-4 max-w-2xl leading-relaxed">
          Structured directly from my latest resume across Data Analytics, AI/ML, Software
          Engineering, Cloud/Automation, and core professional strengths.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="editorial-card rounded-3xl p-7 flex flex-col justify-between">
              <div>
                <div className={`w-10 h-1 rounded-full ${barColors[cat.accent]} mb-4`} />
                <h2 className="text-xl font-bold font-display text-slate-900">{cat.title}</h2>
                <p className="text-xs text-slate-500 mt-1.5">{cat.subtitle}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs font-medium px-3 py-1.5 rounded-xl border ${pillColors[cat.accent]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
