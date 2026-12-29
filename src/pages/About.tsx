import { GraduationCap, Languages, MapPin, Download } from "lucide-react";
import PageLayout from "../layouts/PageLayout";
import { profile } from "../data/profile";

export default function About() {
  return (
    <PageLayout>
      <section className="section-shell pt-8">
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
          About Me
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold font-display text-slate-900 mt-3 max-w-3xl leading-tight">
          Turning data & AI research into clear, reliable products.
        </h1>

        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 mt-10 items-start">
          <div className="editorial-card rounded-3xl p-7 sm:p-9 space-y-5 text-slate-600 leading-relaxed">
            <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
              {profile.summary}
            </p>
            <p className="text-sm sm:text-base">
              I have developed AI/ML systems end to end—from multi-agent RAG assistants and
              computer vision pipelines to full-stack coding judges and Power BI dashboards—while
              interning across Generative AI, academic research at IIT Delhi, and data analytics.
            </p>
            <p className="text-sm sm:text-base">
              I enjoy learning quickly, communicating technical insights clearly for non-technical
              stakeholders, and taking strong ownership from problem definition to deployment.
            </p>

            <div className="pt-4">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1e3a8a] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition"
              >
                <Download className="w-4 h-4" />
                Download Full Resume
              </a>
            </div>
          </div>

          {/* Education & Profile Card */}
          <div className="space-y-4">
            <div className="editorial-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-[#eff6ff] text-[#1e3a8a]">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-mono text-slate-500">Education</p>
                  <p className="text-sm font-bold text-slate-900">{profile.period}</p>
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold font-display text-slate-900">
                  B.Tech, Artificial Intelligence & Machine Learning
                </h2>
                <p className="text-sm text-slate-600 mt-1">{profile.college}</p>
                <span className="inline-block mt-3 text-xs font-mono font-semibold px-3 py-1 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200">
                  CGPA {profile.cgpa}
                </span>
              </div>
            </div>

            <div className="editorial-card rounded-2xl p-5 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-slate-100 text-slate-700">
                <Languages className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] font-mono text-slate-500">Languages</p>
                <p className="text-sm font-semibold text-slate-900">
                  {profile.languages.join(" · ")}
                </p>
              </div>
            </div>

            <div className="editorial-card rounded-2xl p-5 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-slate-100 text-slate-700">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] font-mono text-slate-500">Location</p>
                <p className="text-sm font-semibold text-slate-900">{profile.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {profile.stats.map((s) => (
            <div key={s.label} className="editorial-card rounded-2xl p-6">
              <p className="text-3xl font-bold font-display text-[#1e3a8a]">{s.value}</p>
              <p className="text-sm font-semibold text-slate-900 mt-1">{s.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
