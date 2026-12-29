import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Code2,
  Download,
  GitBranch,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  X,
} from "lucide-react";
import { profile } from "../../data/profile";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MeetDeveloperModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] bg-[#f4f6fa] text-slate-900 overflow-y-auto"
        >
          {/* Separate, crisp, non-anime personal profile header */}
          <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Domain Experience
            </button>
            <button
              onClick={onClose}
              aria-label="Close developer profile"
              className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-w-5xl mx-auto px-6 py-12 sm:py-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid md:grid-cols-[340px_1fr] gap-10 items-center bg-white rounded-[2rem] border border-slate-200 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.18)] p-7 sm:p-10"
            >
              {/* Actual personal photograph */}
              <div className="relative rounded-3xl bg-gradient-to-b from-slate-100 via-blue-50/70 to-slate-200/80 border border-slate-200 pt-6 px-4 overflow-hidden">
                <img
                  src="/images/sindhu-profile.png"
                  alt="Sindhu Kumari"
                  className="w-full h-[380px] object-contain object-bottom mx-auto"
                />
              </div>

              {/* Introduction */}
              <div className="space-y-5">
                <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 font-semibold">
                  Meet the Developer
                </span>

                <div>
                  <h2 className="text-3xl sm:text-5xl font-bold font-display text-slate-900">
                    {profile.name}
                  </h2>
                  <p className="text-sm sm:text-base font-medium text-blue-700 mt-1.5">
                    {profile.role}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {profile.summary}
                </p>

                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">Education</p>
                      <p className="text-slate-600 mt-0.5">
                        {profile.degree} · CGPA {profile.cgpa}
                      </p>
                      <p className="text-slate-500">{profile.college}</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">Interests & Location</p>
                      <p className="text-slate-600 mt-0.5">
                        AI/ML, GenAI, Data Analytics & Full-Stack Engineering
                      </p>
                      <p className="text-slate-500">{profile.location}</p>
                    </div>
                  </div>
                </div>

                {/* Links: LinkedIn, GitHub, HackerRank, Email */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition"
                  >
                    <Link2 className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
                  >
                    <GitBranch className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href="https://www.hackerrank.com/profile/sindhurajpoot26"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
                  >
                    <Code2 className="w-4 h-4" />
                    HackerRank
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                  <a
                    href="/resume.pdf"
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-semibold transition"
                  >
                    <Download className="w-4 h-4" />
                    Resume
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
