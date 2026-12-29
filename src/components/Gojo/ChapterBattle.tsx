import { motion } from "framer-motion";
import { ArrowDown, Brain, Code2, Sparkles } from "lucide-react";
import EnergyParticles from "./EnergyParticles";

const PILLARS = [
  {
    title: "ARTIFICIAL INTELLIGENCE",
    icon: Brain,
    accent: "blue" as const,
    subtitle: "Machine Learning | Deep Learning | NLP | Computer Vision",
    description:
      "Building end-to-end intelligent systems — from CNN facial emotion recognition and traffic detection to Multi-Agent RAG assistants and autonomous drone vision pipelines.",
  },
  {
    title: "ENGINEERING",
    icon: Code2,
    accent: "purple" as const,
    subtitle: "Python | C++ | SQL | Problem Solving",
    description:
      "Architecting reliable APIs, data pipelines, Dockerized coding judges, and scalable software backed by strong CS fundamentals and algorithmic thinking.",
  },
  {
    title: "INNOVATION",
    icon: Sparkles,
    accent: "dual" as const,
    subtitle: "Generative AI | LLMs | Research | Real-world Applications",
    description:
      "Advancing low-resource multilingual translation at MISN Lab (IIT Delhi) and building Gemini-powered tools for personalized learning and job-pipeline automation.",
  },
];

interface Props {
  onContinue: () => void;
}

export default function ChapterBattle({ onContinue }: Props) {
  return (
    <section
      id="battle"
      className="relative min-h-screen flex items-center py-28 overflow-hidden border-y border-[#00c8ff]/15"
    >
      {/* Page 02 supplied Gojo battle image */}
      <div className="absolute inset-0">
        <img
          src="/images/gojo-battle.jpg"
          alt="Gojo action battle scene with blue and purple energy"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(5,5,16,0.92) 0%, rgba(8,13,36,0.7) 50%, rgba(5,5,16,0.92) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-transparent to-[#050510]" />
      </div>

      {/* Opposing Blue vs Purple Energy Waves */}
      <div
        aria-hidden="true"
        className="clash-left absolute -left-32 top-1/4 w-[460px] h-[460px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,200,255,0.42), rgba(37,99,235,0.18) 55%, transparent 75%)" }}
      />
      <div
        aria-hidden="true"
        className="clash-right absolute -right-32 top-1/4 w-[460px] h-[460px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.42), rgba(124,58,237,0.18) 55%, transparent 75%)" }}
      />

      {/* Animated SVG Energy Curves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
      >
        <defs>
          <linearGradient id="waveBlue2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00c8ff" stopOpacity="0" />
            <stop offset="45%" stopColor="#00c8ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="wavePurple2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
            <stop offset="55%" stopColor="#a855f7" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00c8ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 0 180 Q 300 60 600 200 T 1200 180"
          fill="none"
          stroke="url(#waveBlue2)"
          strokeWidth="2.5"
          initial={{ pathLength: 0.2, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />
        <motion.path
          d="M 0 240 Q 320 350 600 200 T 1200 220"
          fill="none"
          stroke="url(#wavePurple2)"
          strokeWidth="2.5"
          initial={{ pathLength: 0.2, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        />
      </svg>

      <div
        aria-hidden="true"
        className="energy-streak absolute top-[22%] left-0 w-[35%] h-[2px] bg-gradient-to-r from-transparent via-[#00c8ff] to-transparent pointer-events-none"
        style={{ "--dur": "6s", "--delay": "0s" } as React.CSSProperties}
      />
      <div
        aria-hidden="true"
        className="energy-streak absolute bottom-[24%] left-0 w-[38%] h-[2px] bg-gradient-to-r from-transparent via-[#a855f7] to-transparent pointer-events-none"
        style={{ "--dur": "7.5s", "--delay": "1.8s" } as React.CSSProperties}
      />

      <EnergyParticles count={10} />

      <div className="relative z-10 section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#a855f7]/40 bg-[#080d24]/80 text-[11px] font-mono uppercase tracking-[0.22em] text-[#a855f7]">
            Page 02 · Battle Arena — The Limitless
          </span>

          <h2 className="mt-6 text-4xl sm:text-6xl font-bold font-display tracking-tight">
            <span className="text-gradient-blue glow-text-blue">BEYOND</span>{" "}
            <span className="text-slate-100">THE</span>{" "}
            <span className="text-gradient-purple glow-text-purple">LIMITS</span>
          </h2>

          <p className="mt-5 text-base sm:text-xl text-slate-200/90 leading-relaxed">
            Turning ideas into intelligent solutions through technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const ringStyle =
              pillar.accent === "blue"
                ? "border-[#00c8ff]/35 hover:border-[#00c8ff]"
                : pillar.accent === "purple"
                ? "border-[#a855f7]/35 hover:border-[#a855f7]"
                : "border-[#7c3aed]/40 hover:border-[#00c8ff]";

            const iconBg =
              pillar.accent === "blue"
                ? "bg-[#2563eb]/20 text-[#00c8ff] border-[#00c8ff]/30"
                : pillar.accent === "purple"
                ? "bg-[#7c3aed]/25 text-[#a855f7] border-[#a855f7]/35"
                : "bg-gradient-to-br from-[#2563eb]/25 to-[#7c3aed]/25 text-[#f8fafc] border-[#00c8ff]/30";

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-7 bg-[#080d24]/80 backdrop-blur-xl border transition-all ${ringStyle}`}
              >
                <span className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-5 ${iconBg}`}>
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="text-xl font-bold font-display text-[#f8fafc] tracking-wide">
                  {pillar.title}
                </h3>
                <p className="text-[11px] font-mono text-[#00c8ff] mt-2 leading-relaxed">
                  {pillar.subtitle}
                </p>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <button
            onClick={onContinue}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-hollow-purple text-white text-xs sm:text-sm font-bold tracking-[0.12em] uppercase cursor-pointer"
          >
            Continue Exploring
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
