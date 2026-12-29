import { Award, ExternalLink, FlaskConical, Trophy } from "lucide-react";
import PageLayout from "../layouts/PageLayout";
import { achievements, certifications, researchItems } from "../data/research";

export default function Research() {
  return (
    <PageLayout>
      <section className="section-shell pt-8">
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
          Research & Recognition
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold font-display text-slate-900 mt-3">
          Research, Achievements & Certifications
        </h1>
        <p className="text-slate-600 mt-4 max-w-2xl leading-relaxed">
          Applied AI research work, selective national fellowships, hackathon placements, and
          verified engineering credentials.
        </p>

        {/* Research Cards */}
        <div className="space-y-5 mt-12">
          {researchItems.map((item) => (
            <div key={item.title} className="editorial-card rounded-3xl p-7 flex flex-col sm:flex-row gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                <FlaskConical className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-bold font-display text-slate-900">{item.title}</h2>
                  <span className="text-xs font-mono text-slate-500">{item.period}</span>
                </div>
                <p className="text-sm font-semibold text-[#0f766e] mt-1">{item.organization}</p>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 flex items-center gap-2.5 mb-6">
            <Trophy className="w-6 h-6 text-[#b45309]" />
            Achievements & Hackathons
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {achievements.map((a) => (
              <div key={a.title} className="editorial-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-[#b45309] border border-amber-200">
                      {a.tag}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#1e3a8a]">{a.metric}</span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-slate-900">{a.title}</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{a.detail}</p>
                </div>
                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f766e] hover:underline mt-4"
                  >
                    Open Live Project
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 flex items-center gap-2.5 mb-6">
            <Award className="w-6 h-6 text-[#1e3a8a]" />
            Certifications & Training
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="editorial-card rounded-2xl p-5 flex items-center justify-between gap-4 group"
              >
                <div>
                  <h3 className="text-base font-bold font-display text-slate-900 group-hover:text-[#1e3a8a] transition">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{cert.subtitle}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#1e3a8a] shrink-0 transition" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
