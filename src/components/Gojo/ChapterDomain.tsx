import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FlaskConical,
  GitBranch,
  GraduationCap,
  Languages,
  Link2,
  Mail,
  MapPin,
  Phone,
  Play,
  Send,
  Trophy,
  UserRound,
} from "lucide-react";
import toast from "react-hot-toast";
import { experiences, profile } from "../../data/profile";
import { projects, type ProjectItem } from "../../data/projects";
import { skillCategories } from "../../data/skills";
import { achievements, certifications, researchItems } from "../../data/research";

const FILTERS = ["All", "AI / GenAI", "Computer Vision", "Full-Stack", "Data & Cloud"] as const;

interface Props {
  onOpenDemo: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onOpenDeveloper: () => void;
}

export default function ChapterDomain({ onOpenDemo, onOpenResume, onOpenDeveloper }: Props) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const visibleProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const copyValue = (label: string, val: string) => {
    navigator.clipboard?.writeText(val);
    toast.success(`Copied ${label}: ${val}`);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject || `Portfolio inquiry from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.location.href = mailto;
    toast.success("Opening your email client to send the message!");
  };

  return (
    <div className="relative bg-[#050510] text-[#f8fafc] overflow-hidden">
      {/* Subtle futuristic grid texture across Chapter 3 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: "url('/gojo/cyber-grid.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Chapter 3 Full Cinematic Opener — 3rd supplied Gojo image (Unlimited Void) */}
      <div className="relative z-10 min-h-[82vh] flex items-center justify-center border-b border-[#00c8ff]/20 py-28 overflow-hidden">
        <img
          src="/images/gojo-void.jpg"
          alt="Gojo Domain Expansion Unlimited Void"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70 bg-ken-burns"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(8,13,36,0.28) 0%, rgba(5,5,16,0.72) 66%, rgba(5,5,16,0.96) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-transparent to-[#050510]" />

        {/* Subtle Domain Void Rings */}
        <div
          aria-hidden="true"
          className="ring-spin absolute left-1/2 top-1/2 w-[480px] h-[480px] sm:w-[680px] sm:h-[680px] rounded-full border border-[#a855f7]/25 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="ring-spin-reverse absolute left-1/2 top-1/2 w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] rounded-full border border-dashed border-[#00c8ff]/30 pointer-events-none"
        />

        <div className="relative z-10 section-shell text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#a855f7]/50 bg-[#080d24]/80 backdrop-blur-md text-[11px] font-mono uppercase tracking-[0.24em] text-[#a855f7] shadow-[0_0_24px_rgba(168,85,247,0.28)]">
            Page 03 · Domain Expansion — Infinite Void
          </span>
          <h2 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold font-display leading-tight glow-text-purple">
            <span className="text-gradient-infinity">MY PROFESSIONAL WORLD</span>
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Inside the domain — real research at IIT Delhi, production AI/ML builds, verified metrics, and full-stack engineering.
          </p>

          {/* Quick section jump pills */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 max-w-3xl">
            {[
              { id: "about", label: "About" },
              { id: "skills", label: "Skills" },
              { id: "experience", label: "Experience" },
              { id: "projects", label: "Projects" },
              { id: "achievements", label: "Achievements" },
              { id: "education", label: "Education" },
              { id: "research", label: "Research" },
              { id: "contact", label: "Contact" },
            ].map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-4 py-2 rounded-xl border border-white/15 bg-[#080d24]/75 backdrop-blur-md text-xs font-mono uppercase tracking-wider text-slate-200 hover:border-[#00c8ff] hover:text-[#00c8ff] hover:bg-[#00c8ff]/10 transition"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ================= ABOUT ================= */}
      <section id="about" className="relative z-10 section-shell py-24 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#00c8ff]">
              01 · Identity
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold font-display mt-2 text-white">
              About Me
            </h2>
          </div>
          <button
            onClick={onOpenDeveloper}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#a855f7]/50 bg-[#7c3aed]/20 hover:bg-[#7c3aed]/35 text-xs font-semibold text-white transition cursor-pointer self-start"
          >
            <UserRound className="w-4 h-4 text-[#a855f7]" />
            Meet the Developer (Personal Photo)
          </button>
        </div>

        <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="domain-card rounded-3xl p-7 sm:p-9 space-y-4"
          >
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium">
              {profile.summary}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              From curating low-resource multilingual datasets at MISN Lab (IIT Delhi) to building a Gemini-powered Knowledge Retention Predictor and multi-agent RAG assistants, I bridge rigorous data analysis with modern software engineering.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-hollow-purple text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Preview / Download Resume
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-neon-outline text-slate-100 text-xs font-semibold"
              >
                <GitBranch className="w-4 h-4 text-[#00c8ff]" />
                GitHub Profile
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="domain-card rounded-2xl p-5 flex flex-col justify-center">
                <p className="text-2xl sm:text-3xl font-bold font-display text-gradient-blue">
                  {s.value}
                </p>
                <p className="text-xs font-semibold text-white mt-1">{s.label}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="relative z-10 section-shell py-24 border-t border-white/10 scroll-mt-20">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#a855f7]">
          02 · Cursed Technique Stack
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold font-display mt-2 text-white">
          Skills & Technologies
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="domain-card rounded-3xl p-6"
            >
              <div className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#00c8ff] to-[#a855f7] mb-4" />
              <h3 className="text-lg font-bold font-display text-white">{cat.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{cat.subtitle}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-lg bg-[#080d24] border border-[#00c8ff]/20 text-slate-200 hover:border-[#00c8ff]/60 hover:text-[#00c8ff] transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section id="experience" className="relative z-10 section-shell py-24 border-t border-white/10 scroll-mt-20">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#00c8ff]">
          03 · Battlefield Record
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold font-display mt-2 text-white">
          Experience
        </h2>

        <div className="relative mt-12 space-y-6 before:hidden sm:before:block before:content-[''] before:absolute before:left-[23px] before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#00c8ff] before:via-[#7c3aed] before:to-[#a855f7]">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative sm:pl-16"
            >
              <span className="hidden sm:flex absolute left-0 top-6 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#7c3aed] text-white items-center justify-center shadow-[0_0_24px_rgba(0,200,255,0.35)]">
                <Briefcase className="w-5 h-5" />
              </span>

              <div className="domain-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#00c8ff]/15 border border-[#00c8ff]/35 text-[#00c8ff]">
                    {exp.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-[#a855f7]" />
                    {exp.period}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-4">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-[#a855f7] mt-1">{exp.company}</p>
                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#00c8ff] shrink-0 mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/10">
                  {exp.tech.map((t) => (
                    <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="relative z-10 section-shell py-24 border-t border-white/10 scroll-mt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#a855f7]">
              04 · Limitless Builds
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold font-display mt-2 text-white">
              Projects & Interactive Demos
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  filter === cat
                    ? "bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white border-[#00c8ff]/50 shadow-[0_0_18px_rgba(124,58,237,0.4)]"
                    : "bg-[#080d24]/80 text-slate-300 border-white/15 hover:border-[#00c8ff]/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className={`domain-card rounded-3xl overflow-hidden flex flex-col ${
                project.featured && filter === "All" ? "md:col-span-2 lg:grid lg:grid-cols-[1.05fr_1fr]" : ""
              }`}
            >
              {/* Visual header */}
              <div className="relative min-h-[210px] bg-[#080d24] overflow-hidden border-b lg:border-b-0 border-white/10">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full object-cover opacity-90 ${
                      project.featured && filter === "All" ? "h-full min-h-[280px]" : "h-52"
                    }`}
                  />
                ) : (
                  <div className="w-full h-full min-h-[210px] p-6 flex flex-col justify-between bg-gradient-to-br from-[#080d24] via-[#13113b] to-[#2563eb]/40">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#00c8ff]/35 text-[#00c8ff] bg-[#00c8ff]/10">
                        {project.category}
                      </span>
                      <span className="text-[10px] font-mono text-[#a855f7]">{project.status}</span>
                    </div>
                    <p className="text-2xl font-bold font-display text-white my-4">{project.title}</p>
                    <p className="text-[11px] font-mono text-slate-300">{project.metrics}</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/85 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Body */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#7c3aed]/20 border border-[#a855f7]/35 text-[#a855f7]">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-[#00c8ff]">{project.metrics}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 mt-6 pt-5 border-t border-white/10">
                  <button
                    onClick={() => onOpenDemo(project)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-hollow-purple text-white text-xs font-semibold cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Interactive Demo
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#00c8ff]/15 border border-[#00c8ff]/45 text-[#00c8ff] hover:bg-[#00c8ff]/25 text-xs font-semibold transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Site
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl btn-neon-outline text-slate-200 text-xs font-semibold"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ================= ACHIEVEMENTS ================= */}
      <section id="achievements" className="relative z-10 section-shell py-24 border-t border-white/10 scroll-mt-20">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#00c8ff]">
          05 · Distinctions
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold font-display mt-2 text-white flex items-center gap-3">
          <Trophy className="w-9 h-9 text-[#a855f7]" />
          Achievements & Certifications
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {achievements.map((a) => (
            <div key={a.title} className="domain-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#a855f7]/20 border border-[#a855f7]/35 text-[#a855f7]">
                    {a.tag}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#00c8ff]">{a.metric}</span>
                </div>
                <h3 className="text-lg font-bold font-display text-white">{a.title}</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{a.detail}</p>
              </div>
              {a.link && (
                <a
                  href={a.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00c8ff] hover:underline mt-4"
                >
                  Open Live Project
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-8">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="domain-card rounded-2xl p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-[#2563eb]/20 text-[#00c8ff] border border-[#00c8ff]/25">
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#00c8ff] transition">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-400">{cert.subtitle}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#00c8ff] shrink-0 transition" />
            </a>
          ))}
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section id="education" className="relative z-10 section-shell py-24 border-t border-white/10 scroll-mt-20">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#a855f7]">
          06 · Foundation
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold font-display mt-2 text-white">
          Education
        </h2>

        <div className="space-y-4 mt-10">
          <div className="domain-card rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="p-3.5 rounded-2xl bg-gradient-to-br from-[#2563eb]/30 to-[#7c3aed]/30 border border-[#00c8ff]/35 text-[#00c8ff]">
                <GraduationCap className="w-7 h-7" />
              </span>
              <div>
                <h3 className="text-2xl font-bold font-display text-white">
                  B.Tech, Artificial Intelligence and Machine Learning
                </h3>
                <p className="text-sm text-[#a855f7] font-medium mt-1">{profile.college}</p>
                <p className="text-xs font-mono text-slate-400 mt-1">{profile.period}</p>
                <div className="flex items-center gap-2 text-xs text-slate-300 mt-3">
                  <Languages className="w-4 h-4 text-[#00c8ff]" />
                  <span>Languages: {profile.languages.join(" · ")}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#080d24] border border-[#00c8ff]/35 px-6 py-4 text-center shrink-0">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">CGPA</p>
              <p className="text-3xl font-bold font-display text-gradient-blue mt-0.5">
                {profile.cgpa}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="domain-card rounded-2xl p-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold font-display text-white">
                  K.C. Public Senior Secondary School
                </h3>
                <p className="text-xs text-slate-400 mt-1">Senior Secondary — CBSE</p>
              </div>
              <span className="text-lg font-bold font-display text-[#00c8ff]">70%</span>
            </div>

            <div className="domain-card rounded-2xl p-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold font-display text-white">
                  Maharishi Dayanand Inter College
                </h3>
                <p className="text-xs text-slate-400 mt-1">Secondary — UP Board</p>
              </div>
              <span className="text-lg font-bold font-display text-[#a855f7]">88.6%</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= RESEARCH & OPEN SOURCE ================= */}
      <section id="research" className="relative z-10 py-24 border-t border-white/10 overflow-hidden scroll-mt-20">
        <img
          src="/images/gojo-void.jpg"
          alt="Unlimited Void cosmic backdrop"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#050510]/70 to-[#050510] pointer-events-none" />

        <div className="relative z-10 section-shell">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#00c8ff]">
            07 · Research & Open Source
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-display mt-2 text-white">
            Research Contributions
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {researchItems.map((item) => (
              <div key={item.title} className="domain-card rounded-3xl p-7">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="p-2.5 rounded-xl bg-[#7c3aed]/25 border border-[#a855f7]/35 text-[#a855f7]">
                    <FlaskConical className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-mono text-[#00c8ff]">{item.period}</span>
                </div>
                <h3 className="text-xl font-bold font-display text-white">{item.title}</h3>
                <p className="text-xs font-medium text-[#a855f7] mt-1">{item.organization}</p>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">{item.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.technologies.map((t) => (
                    <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="relative z-10 section-shell py-24 border-t border-white/10 scroll-mt-20">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#a855f7]">
          08 · Transmission
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold font-display mt-2 text-white">
          <span className="text-gradient-infinity">LET’S BUILD SOMETHING LIMITLESS.</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl">
          Open to Graduate Engineer Trainee, AI/ML, Data Analytics, and Full-Stack opportunities.
        </p>

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 mt-10">
          <div className="space-y-3.5">
            <div className="domain-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 min-w-0">
                <span className="p-2.5 rounded-xl bg-[#2563eb]/20 text-[#00c8ff]">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono text-slate-400">Email</p>
                  <p className="text-sm font-semibold text-white truncate">{profile.email}</p>
                </div>
              </a>
              <button
                onClick={() => copyValue("email", profile.email)}
                aria-label="Copy email"
                className="p-2 rounded-lg border border-white/15 text-slate-300 hover:text-[#00c8ff] cursor-pointer"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <div className="domain-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="flex items-center gap-3 min-w-0">
                <span className="p-2.5 rounded-xl bg-[#7c3aed]/25 text-[#a855f7]">
                  <Phone className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono text-slate-400">Phone</p>
                  <p className="text-sm font-semibold text-white truncate">{profile.phone}</p>
                </div>
              </a>
              <button
                onClick={() => copyValue("phone", profile.phone)}
                aria-label="Copy phone"
                className="p-2 rounded-lg border border-white/15 text-slate-300 hover:text-[#a855f7] cursor-pointer"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <a href={profile.github} target="_blank" rel="noreferrer" className="domain-card rounded-2xl p-4 flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-white/10 text-white">
                <GitBranch className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10px] font-mono text-slate-400">GitHub</p>
                <p className="text-sm font-semibold text-white">github.com/Sindhurajpoot</p>
              </div>
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="domain-card rounded-2xl p-4 flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-[#2563eb]/20 text-[#00c8ff]">
                <Link2 className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10px] font-mono text-slate-400">LinkedIn</p>
                <p className="text-sm font-semibold text-white">linkedin.com/in/sindhu-kumari-62a258290</p>
              </div>
            </a>

            <a href="https://www.hackerrank.com/profile/sindhurajpoot26" target="_blank" rel="noreferrer" className="domain-card rounded-2xl p-4 flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10px] font-mono text-slate-400">HackerRank</p>
                <p className="text-sm font-semibold text-white">hackerrank.com/profile/sindhurajpoot26</p>
              </div>
            </a>

            <div className="domain-card rounded-2xl p-4 flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-[#7c3aed]/25 text-[#a855f7]">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10px] font-mono text-slate-400">Location</p>
                <p className="text-sm font-semibold text-white">{profile.location}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="domain-card rounded-3xl p-7 space-y-4">
            <h3 className="text-xl font-bold font-display text-white">Send a Message</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-xl bg-[#050510]/80 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#00c8ff]"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className="w-full rounded-xl bg-[#050510]/80 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#00c8ff]"
              />
            </div>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="w-full rounded-xl bg-[#050510]/80 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#00c8ff]"
            />
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the opportunity, project, or collaboration..."
              className="w-full rounded-xl bg-[#050510]/80 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#00c8ff] resize-none"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl btn-hollow-purple text-white text-sm font-semibold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
