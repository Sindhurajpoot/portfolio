import { motion } from "framer-motion";
import {
  ArrowDown,
  Briefcase,
  Download,
  FolderGit2,
  Sparkles,
  User,
  UserRound,
} from "lucide-react";
import EnergyParticles from "./EnergyParticles";

interface Props {
  onNavigate: (id: string) => void;
  onOpenDeveloper: () => void;
}

export default function ChapterIntro({ onNavigate, onOpenDeveloper }: Props) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Background supplied Gojo image with subtle Ken Burns parallax */}
      <div className="absolute inset-0">
        <img
          src="/gojo/gojo-intro.jpg"
          alt="Gojo Satoru cosmic purple domain"
          className="w-full h-full object-cover object-center bg-ken-burns opacity-75"
        />
        {/* Deep navy / black cinematic vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(8,13,36,0.32) 0%, rgba(5,5,16,0.82) 68%, rgba(5,5,16,0.96) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-[#050510]/65" />
      </div>

      {/* Animated electric-blue & purple energy orbs */}
      <div
        aria-hidden="true"
        className="energy-orb-pulse absolute -top-20 -left-24 w-[480px] h-[480px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,200,255,0.28), transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="energy-orb-pulse absolute -bottom-24 -right-20 w-[520px] h-[520px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.30), transparent 70%)" }}
      />

      {/* Slowly rotating Infinity rings */}
      <div
        aria-hidden="true"
        className="ring-spin absolute left-1/2 top-1/2 w-[560px] h-[560px] sm:w-[700px] sm:h-[700px] rounded-full border border-[#00c8ff]/20 pointer-events-none"
      >
        <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#00c8ff] shadow-[0_0_16px_#00c8ff]" />
      </div>
      <div
        aria-hidden="true"
        className="ring-spin-reverse absolute left-1/2 top-1/2 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full border border-dashed border-[#a855f7]/30 pointer-events-none"
      >
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#a855f7] shadow-[0_0_14px_#a855f7]" />
      </div>

      {/* Energy particles */}
      <EnergyParticles count={14} />

      {/* Horizontal energy light streak */}
      <div
        aria-hidden="true"
        className="energy-streak absolute top-[32%] left-0 w-[40%] h-[2px] bg-gradient-to-r from-transparent via-[#00c8ff]/70 to-transparent pointer-events-none"
        style={{ "--dur": "8s", "--delay": "0.5s" } as React.CSSProperties}
      />

      {/* Main Content */}
      <div className="relative z-10 section-shell text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c8ff]/35 bg-[#080d24]/75 backdrop-blur-md text-[11px] font-mono uppercase tracking-[0.22em] text-[#00c8ff] mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#00c8ff] pulse-dot" />
          Chapter I · The Strongest
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold font-display tracking-tight leading-[0.98] glow-text-blue"
        >
          <span className="text-gradient-infinity">SINDHU KUMARI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-5 text-base sm:text-xl lg:text-2xl font-medium text-slate-100/95 tracking-wide max-w-3xl"
        >
          AI/ML Developer <span className="text-[#00c8ff]">|</span> Data Enthusiast{" "}
          <span className="text-[#a855f7]">|</span> Building Intelligent Systems
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-4 text-sm sm:text-base font-mono text-[#a855f7] glow-text-purple tracking-wider"
        >
          “Exploring Intelligence Beyond Limits.”
        </motion.p>

        {/* Primary CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 max-w-3xl"
        >
          <button
            onClick={() => onNavigate("battle")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl btn-hollow-purple text-white text-xs sm:text-sm font-bold tracking-[0.12em] uppercase cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Expand Domain
          </button>

          <button
            onClick={() => onNavigate("projects")}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl btn-neon-outline text-[#f8fafc] text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase cursor-pointer"
          >
            <FolderGit2 className="w-4 h-4 text-[#00c8ff]" />
            Explore Projects
          </button>

          <button
            onClick={() => onNavigate("about")}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl btn-neon-outline text-[#f8fafc] text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase cursor-pointer"
          >
            <User className="w-4 h-4 text-[#a855f7]" />
            About Me
          </button>

          <button
            onClick={() => onNavigate("experience")}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl btn-neon-outline text-[#f8fafc] text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase cursor-pointer"
          >
            <Briefcase className="w-4 h-4 text-[#00c8ff]" />
            My Experience
          </button>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl btn-neon-outline text-[#f8fafc] text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase"
          >
            <Download className="w-4 h-4 text-[#a855f7]" />
            Download Resume
          </a>

          <button
            onClick={onOpenDeveloper}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#a855f7]/60 bg-[#7c3aed]/20 hover:bg-[#7c3aed]/35 text-[#f8fafc] text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase transition cursor-pointer shadow-[0_0_20px_rgba(124,58,237,0.3)]"
          >
            <UserRound className="w-4 h-4 text-[#a855f7]" />
            Meet the Developer
          </button>
        </motion.div>

        {/* Scroll cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          onClick={() => onNavigate("battle")}
          aria-label="Scroll to next chapter"
          className="mt-14 inline-flex flex-col items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-slate-400 hover:text-[#00c8ff] transition cursor-pointer"
        >
          <span>Enter The Clash</span>
          <ArrowDown className="w-4 h-4 float-gentle" />
        </motion.button>
      </div>
    </section>
  );
}
