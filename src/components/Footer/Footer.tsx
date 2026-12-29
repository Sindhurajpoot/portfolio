import { GitBranch, Link2, Mail, Download } from "lucide-react";
import { profile } from "../../data/profile";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white/70">
      <div className="section-shell py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
              Let’s build thoughtful, data-driven products.
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Open to Graduate Engineer Trainee, Data Analytics, AI/ML, and Full-Stack roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="p-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-[#1e3a8a] hover:border-[#1e3a8a]/40 transition"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-[#1e3a8a] hover:border-[#1e3a8a]/40 transition"
            >
              <GitBranch className="w-5 h-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-[#1e3a8a] hover:border-[#1e3a8a]/40 transition"
            >
              <Link2 className="w-5 h-5" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#1e3a8a] text-white text-sm font-semibold hover:bg-[#1d4ed8] transition"
            >
              <Download className="w-4 h-4" />
              Resume PDF
            </a>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500">
          <span>© 2026 {profile.name} · {profile.location}</span>
          <span>{profile.email} · {profile.phone}</span>
        </div>
      </div>
    </footer>
  );
}
