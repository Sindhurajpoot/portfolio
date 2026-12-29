import { motion } from "framer-motion";
import { ArrowRight, Download, GitBranch, Link2, Mail, MapPin, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import { profile } from "../../data/profile";

interface HeroProps {
  onOpenFeaturedDemo: () => void;
}

export default function Hero({ onOpenFeaturedDemo }: HeroProps) {
  return (
    <section className="section-shell pt-8 pb-16">
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-medium text-slate-700 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#0f766e] pulse-dot" />
            Open to Graduate Engineer Trainee · Data, AI/ML & Software
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display leading-[1.03] text-slate-900">
            <span className="text-gradient-royal">{profile.name}</span>
          </h1>

          <div className="mt-4 text-xl sm:text-2xl font-display font-semibold text-[#1e3a8a] min-h-[2rem]">
            <TypeAnimation
              sequence={[
                "Data Analytics & Power BI",
                2000,
                "AI / Machine Learning Engineer",
                2000,
                "Generative AI & RAG Systems",
                2000,
                "Research Intern @ IIT Delhi",
                2000,
                "Full-Stack Developer",
                2000,
              ]}
              wrapper="span"
              speed={48}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
            {profile.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1e3a8a] hover:bg-[#1d4ed8] text-white text-sm font-semibold shadow-sm transition"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={onOpenFeaturedDemo}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#f0fdfa] border border-teal-200 text-[#0f766e] hover:bg-teal-100/70 text-sm font-semibold transition cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Try Flagship Demo
            </button>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-800 text-sm font-semibold transition"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 mt-8 pt-6 border-t border-slate-200/80 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#1e3a8a]" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#1e3a8a] transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#1e3a8a]" />
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1e3a8a] transition"
            >
              <GitBranch className="w-3.5 h-3.5 text-[#1e3a8a]" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1e3a8a] transition"
            >
              <Link2 className="w-3.5 h-3.5 text-[#1e3a8a]" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right column — Editorial portrait frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[360px]">
            <div className="rounded-[2rem] bg-gradient-to-br from-[#eff6ff] via-white to-[#f0fdfa] border border-slate-200 shadow-[0_20px_50px_-20px_rgba(30,58,138,0.22)] pt-6 px-4 overflow-hidden">
              <img
                src="/profile.png"
                alt="Sindhu Kumari"
                className="w-full h-[380px] object-contain object-bottom mx-auto"
              />
            </div>

            {/* Floating credential pills */}
            <div className="absolute -left-4 bottom-8 bg-white border border-slate-200 rounded-2xl px-4 py-2.5 shadow-lg float-gentle">
              <p className="text-[11px] font-mono text-slate-500">IIT Delhi · MISN Lab</p>
              <p className="text-xs font-bold text-[#1e3a8a]">Research Intern</p>
            </div>

            <div className="absolute -right-3 top-10 bg-white border border-slate-200 rounded-2xl px-4 py-2.5 shadow-lg float-gentle-delayed">
              <p className="text-[11px] font-mono text-slate-500">AlgoUniversity</p>
              <p className="text-xs font-bold text-[#0f766e]">Top 0.02% Fellow</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="editorial-card rounded-2xl p-5">
            <p className="text-2xl sm:text-3xl font-bold font-display text-[#1e3a8a]">
              {stat.value}
            </p>
            <p className="text-sm font-semibold text-slate-900 mt-1">{stat.label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
