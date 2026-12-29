import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import PageLayout from "../layouts/PageLayout";
import { experiences } from "../data/profile";

export default function Experience() {
  return (
    <PageLayout>
      <section className="section-shell pt-8">
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#1e3a8a]">
          Experience
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold font-display text-slate-900 mt-3">
          Professional Journey
        </h1>
        <p className="text-slate-600 mt-4 max-w-2xl leading-relaxed">
          Internships spanning Generative AI engineering, low-resource multilingual NLP research
          at IIT Delhi, and data analytics with Power BI dashboards.
        </p>

        <div className="relative mt-12 space-y-6 before:hidden sm:before:block before:content-[''] before:absolute before:left-[23px] before:top-4 before:bottom-4 before:w-[2px] before:bg-slate-200">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative sm:pl-16">
              <span className="hidden sm:flex absolute left-0 top-6 w-12 h-12 rounded-2xl bg-[#1e3a8a] text-white items-center justify-center shadow-md">
                <Briefcase className="w-5 h-5" />
              </span>

              <div className="editorial-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200">
                    {exp.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                </div>

                <h2 className="text-2xl font-bold font-display text-slate-900 mt-4">
                  {exp.role}
                </h2>
                <p className="text-sm font-semibold text-[#1e3a8a] mt-1">{exp.company}</p>

                <ul className="mt-5 space-y-3">
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-slate-100">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
