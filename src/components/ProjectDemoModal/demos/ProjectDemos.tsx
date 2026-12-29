import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";

/* =========================================================
   1. Multi-Agent RAG Research Assistant Demo
========================================================= */
const RAG_QUERIES = [
  {
    id: "rag-faith",
    prompt: "How does a critic agent reduce hallucinations in RAG over arXiv papers?",
    chunks: [
      { id: "C1", paper: "arXiv:2310.11511 (Self-RAG)", score: "0.94" },
      { id: "C2", paper: "arXiv:2312.10997 (RAG Survey)", score: "0.91" },
      { id: "C3", paper: "arXiv:2401.08406 (Corrective RAG)", score: "0.88" },
    ],
    answer:
      "A dedicated critic agent decomposes each synthesized sentence into atomic claims and checks entailment against retrieved ChromaDB chunks [C1]. Claims scoring below the support threshold trigger re-retrieval or abstention [C3], cutting unsupported statements significantly on technical QA benchmarks [C2].",
    claims: [
      { text: "Claim 1: Critic decomposes output into atomic verifiable statements", status: "Supported · C1" },
      { text: "Claim 2: Low-entailment claims trigger corrective re-retrieval", status: "Supported · C3" },
      { text: "Claim 3: Reduces unsupported hallucinations in scientific synthesis", status: "Supported · C2" },
    ],
    faithfulness: 96,
  },
  {
    id: "nmt-low",
    prompt: "What curation strategies improve low-resource tribal language translation?",
    chunks: [
      { id: "C1", paper: "arXiv:2207.04672 (NLLB-200)", score: "0.93" },
      { id: "C2", paper: "arXiv:2305.13019 (IndicTrans2)", score: "0.90" },
      { id: "C3", paper: "MISN Internal Pipeline Notes", score: "0.87" },
    ],
    answer:
      "Combining human-in-the-loop validation in Label Studio with automated Pandas/SQL deduplication removes noisy parallel pairs [C3]. Script normalization and LLM-assisted error clustering further boost BLEU stability for low-resource languages such as Gondi, Bhili, Santali, and Mundari [C1][C2].",
    claims: [
      { text: "Claim 1: Label Studio validation filters noisy parallel data", status: "Supported · C3" },
      { text: "Claim 2: Script normalization stabilizes low-resource decoding", status: "Supported · C2" },
      { text: "Claim 3: Multilingual quality filtering improves transfer accuracy", status: "Supported · C1" },
    ],
    faithfulness: 94,
  },
];

export function RagDemo() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [stage, setStage] = useState<number>(3);
  const [running, setRunning] = useState(false);

  const query = RAG_QUERIES[selectedIdx];

  const runPipeline = (idx: number) => {
    setSelectedIdx(idx);
    setRunning(true);
    setStage(0);
    setTimeout(() => setStage(1), 400);
    setTimeout(() => setStage(2), 950);
    setTimeout(() => {
      setStage(3);
      setRunning(false);
    }, 1500);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {RAG_QUERIES.map((q, idx) => (
          <button
            key={q.id}
            onClick={() => runPipeline(idx)}
            className={`text-left text-xs px-3.5 py-2 rounded-xl border transition cursor-pointer ${
              selectedIdx === idx
                ? "bg-[#1e3a8a] text-white border-[#1e3a8a]"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#1e3a8a]/50"
            }`}
          >
            {q.prompt}
          </button>
        ))}
      </div>

      {/* Pipeline stepper */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { step: 1, title: "Retriever Agent", desc: "ChromaDB Top-3 Chunks" },
          { step: 2, title: "Synthesizer Agent", desc: "Citation-backed draft" },
          { step: 3, title: "Critic Agent", desc: "Claim verification" },
        ].map((item) => {
          const active = stage >= item.step;
          return (
            <div
              key={item.step}
              className={`rounded-xl border p-3 transition ${
                active
                  ? "bg-teal-50/80 border-teal-200 text-teal-900"
                  : "bg-slate-50 border-slate-200 text-slate-400"
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <CheckCircle2 className={`w-4 h-4 ${active ? "text-teal-600" : "text-slate-300"}`} />
                {item.title}
              </div>
              <p className="text-[11px] mt-1 opacity-80">{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Synthesized output */}
      <div className="rounded-2xl bg-[#0f172a] text-slate-100 p-5 font-mono text-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="flex items-center gap-2 text-teal-300 font-semibold">
            <Sparkles className="w-4 h-4" />
            {running ? "Executing Multi-Agent Graph..." : "Verified Synthesis Output"}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300">
            Faithfulness: {stage >= 3 ? `${query.faithfulness}%` : "…"}
          </span>
        </div>

        <p className="text-slate-200 font-sans text-sm leading-relaxed">
          {stage >= 2 ? query.answer : "Retrieving and ranking relevant arXiv passages from ChromaDB..."}
        </p>

        {stage >= 1 && (
          <div className="grid sm:grid-cols-3 gap-2 pt-1">
            {query.chunks.map((c) => (
              <div key={c.id} className="rounded-lg bg-slate-800/80 border border-slate-700 p-2.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-blue-300 font-bold">[{c.id}]</span>
                  <span className="text-teal-300">sim {c.score}</span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1 truncate">{c.paper}</p>
              </div>
            ))}
          </div>
        )}

        {stage >= 3 && (
          <div className="space-y-1.5 pt-2 border-t border-slate-800">
            {query.claims.map((claim, i) => (
              <div key={i} className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-slate-300">{claim.text}</span>
                <span className="shrink-0 text-emerald-400 font-semibold">{claim.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   2. Autonomous Drone Landing Simulation Demo
========================================================= */
const FSM_STATES = ["SEARCH", "TRACK", "APPROACH", "LAND"] as const;

export function DroneDemo() {
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((t) => (t + 1) % 120), 65);
    return () => clearInterval(id);
  }, [running]);

  const progress = tick / 119;
  const padX = 110 + Math.sin(progress * Math.PI * 2) * 85 + progress * 40;
  const padY = 175;
  const droneX = progress < 0.25 ? 80 + progress * 140 : padX + (1 - progress) * -35;
  const droneY = 38 + Math.min(progress * 1.15, 1) * (padY - 56);
  const stateIdx = progress < 0.2 ? 0 : progress < 0.45 ? 1 : progress < 0.85 ? 2 : 3;
  const state = FSM_STATES[stateIdx];
  const conf = (0.86 + Math.sin(progress * 6) * 0.08).toFixed(2);
  const predX = 110 + Math.sin((progress + 0.12) * Math.PI * 2) * 85 + (progress + 0.12) * 40;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {FSM_STATES.map((s, i) => (
            <span
              key={s}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border transition ${
                i === stateIdx
                  ? "bg-[#1e3a8a] text-white border-[#1e3a8a]"
                  : i < stateIdx
                  ? "bg-teal-50 text-teal-700 border-teal-200"
                  : "bg-slate-50 text-slate-400 border-slate-200"
              }`}
            >
              {s}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {running ? "Pause" : "Play"}
          </button>
          <button
            onClick={() => setTick(0)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden bg-[#0b1220] border border-slate-800 p-3">
        <svg viewBox="0 0 420 220" className="w-full h-56 block">
          {/* Grid */}
          {[40, 80, 120, 160, 200].map((y) => (
            <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="#1e293b" strokeWidth="1" />
          ))}
          {[60, 120, 180, 240, 300, 360].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="220" stroke="#1e293b" strokeWidth="1" />
          ))}

          {/* Predicted trajectory (LSTM/GRU) */}
          <path
            d={`M ${droneX} ${droneY} Q ${(droneX + predX) / 2} ${(droneY + padY) / 2 - 18} ${predX} ${padY - 4}`}
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="2"
            strokeDasharray="5 5"
          />

          {/* Ground line */}
          <line x1="0" y1="192" x2="420" y2="192" stroke="#334155" strokeWidth="2" />

          {/* Moving pad + YOLO bounding box */}
          <rect x={padX - 30} y={padY} width="60" height="14" rx="4" fill="#1d4ed8" />
          <text x={padX} y={padY + 10.5} textAnchor="middle" fill="white" fontSize="8" fontFamily="monospace">
            PAD H
          </text>
          <rect
            x={padX - 36}
            y={padY - 6}
            width="72"
            height="26"
            rx="2"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
          <text x={padX - 36} y={padY - 10} fill="#38bdf8" fontSize="8" fontFamily="monospace">
            YOLO pad {conf}
          </text>

          {/* Drone */}
          <g transform={`translate(${droneX}, ${droneY})`}>
            <line x1="-18" y1="0" x2="18" y2="0" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <circle cx="-18" cy="-3" r="4" fill="#38bdf8" opacity="0.85" />
            <circle cx="18" cy="-3" r="4" fill="#38bdf8" opacity="0.85" />
            <rect x="-7" y="-5" width="14" height="10" rx="3" fill="#f8fafc" />
            <circle cx="0" cy="0" r="2.5" fill="#0f766e" />
          </g>

          {/* HUD */}
          <text x="12" y="18" fill="#94a3b8" fontSize="9" fontFamily="monospace">
            FSM: {state} | ALT: {((1 - progress) * 14.2).toFixed(1)}m | TRACK: LOCKED
          </text>
        </svg>
      </div>

      <p className="text-xs text-slate-600">
        Interactive simulation showing YOLO bounding-box detection (cyan), LSTM/GRU predicted pad trajectory (dashed teal), and deterministic FSM landing phase progression.
      </p>
    </div>
  );
}

/* =========================================================
   3. Online Judge Demo
========================================================= */
const CODE_SAMPLES: Record<string, string> = {
  Python: `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i`,
  JavaScript: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (seen.has(comp)) return [seen.get(comp), i];
    seen.set(nums[i], i);
  }
}`,
  "C++": `vector<int> twoSum(vector<int>& nums, int target) {
  unordered_map<int, int> seen;
  for (int i = 0; i < nums.size(); i++) {
    if (seen.count(target - nums[i]))
      return {seen[target - nums[i]], i};
    seen[nums[i]] = i;
  }
  return {};
}`,
};

export function OnlineJudgeDemo() {
  const [lang, setLang] = useState("Python");
  const [status, setStatus] = useState<"idle" | "running" | "ac">("ac");

  const runCode = () => {
    setStatus("running");
    setTimeout(() => setStatus("ac"), 750);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#1e3a8a]" />
          <span className="text-sm font-semibold text-slate-900">Problem #104 — Two Sum</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
            Easy
          </span>
        </div>
        <div className="flex gap-1.5">
          {Object.keys(CODE_SAMPLES).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1 rounded-lg text-xs font-medium border cursor-pointer transition ${
                lang === l
                  ? "bg-[#1e3a8a] text-white border-[#1e3a8a]"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <pre className="rounded-2xl bg-[#0f172a] text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-relaxed">
        <code>{CODE_SAMPLES[lang]}</code>
      </pre>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 text-xs">
          {status === "ac" && (
            <>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                ✓ Accepted (14/14 tests)
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-mono">
                Runtime: {lang === "C++" ? "4ms" : lang === "Python" ? "28ms" : "42ms"}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-mono">
                Memory: 14.2 MB
              </span>
            </>
          )}
          {status === "running" && (
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
              Executing in isolated Docker sandbox...
            </span>
          )}
        </div>

        <button
          onClick={runCode}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1e3a8a] text-white text-xs font-semibold hover:bg-[#1d4ed8] transition cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          Run & Submit
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   4. AI Health Guardian Demo
========================================================= */
const SYMPTOMS = [
  { id: "fatigue", label: "Persistent Fatigue", weight: 20 },
  { id: "fever", label: "Mild Fever", weight: 28 },
  { id: "headache", label: "Tension Headache", weight: 18 },
  { id: "cough", label: "Dry Cough", weight: 22 },
  { id: "insomnia", label: "Sleep Disruption", weight: 16 },
];

const MOODS = [
  { id: "calm", label: "Calm", weight: 0 },
  { id: "stressed", label: "Stressed", weight: 18 },
  { id: "anxious", label: "Anxious", weight: 24 },
];

export function HealthGuardianDemo() {
  const [selected, setSelected] = useState<string[]>(["fatigue", "headache"]);
  const [mood, setMood] = useState("stressed");

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const score = Math.min(
    100,
    selected.reduce((sum, id) => sum + (SYMPTOMS.find((s) => s.id === id)?.weight || 0), 0) +
      (MOODS.find((m) => m.id === mood)?.weight || 0)
  );

  const level = score >= 60 ? "Moderate-High" : score >= 30 ? "Moderate" : "Low";
  const badgeClass =
    score >= 60
      ? "bg-amber-50 text-amber-800 border-amber-200"
      : score >= 30
      ? "bg-blue-50 text-blue-800 border-blue-200"
      : "bg-emerald-50 text-emerald-800 border-emerald-200";

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
          Toggle Observed Symptoms
        </p>
        <div className="flex flex-wrap gap-2">
          {SYMPTOMS.map((s) => {
            const on = selected.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => toggle(s.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  on
                    ? "bg-[#0f766e] text-white border-[#0f766e]"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-300"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
          Emotional State Signal
        </p>
        <div className="flex gap-2">
          {MOODS.map((m) => (
            <button
              key={m.id}
              onClick={() => setMood(m.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                mood === m.id
                  ? "bg-[#1e3a8a] text-white border-[#1e3a8a]"
                  : "bg-white text-slate-600 border-slate-200"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#0f766e]" />
            Predicted Triage Risk
          </span>
          <span className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${badgeClass}`}>
            {level} · {score}/100
          </span>
        </div>
        <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.35 }}
            className="h-full rounded-full bg-gradient-to-r from-[#0f766e] via-[#1d4ed8] to-[#b45309]"
          />
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          {score >= 60
            ? "Recommendation: Monitor vitals closely, prioritize hydration and rest, and consider scheduling a clinical consultation if symptoms persist beyond 48 hours."
            : score >= 30
            ? "Recommendation: Reduce screen fatigue, practice guided breathing for stress recovery, and track symptom changes over the next 24 hours."
            : "Recommendation: Signals look balanced. Maintain regular sleep hygiene, hydration, and light daily movement."}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   5. Emotion Detection (FER2013 CNN) Demo
========================================================= */
const EMOTION_PRESETS = [
  {
    name: "Happy",
    emoji: "😊",
    probs: [
      { label: "Happy", pct: 84 },
      { label: "Surprise", pct: 8 },
      { label: "Neutral", pct: 5 },
      { label: "Sad", pct: 1 },
      { label: "Angry", pct: 1 },
      { label: "Fear", pct: 1 },
    ],
  },
  {
    name: "Surprise",
    emoji: "😮",
    probs: [
      { label: "Surprise", pct: 76 },
      { label: "Happy", pct: 11 },
      { label: "Fear", pct: 6 },
      { label: "Neutral", pct: 4 },
      { label: "Angry", pct: 2 },
      { label: "Sad", pct: 1 },
    ],
  },
  {
    name: "Neutral",
    emoji: "😐",
    probs: [
      { label: "Neutral", pct: 71 },
      { label: "Sad", pct: 12 },
      { label: "Happy", pct: 7 },
      { label: "Angry", pct: 5 },
      { label: "Fear", pct: 3 },
      { label: "Surprise", pct: 2 },
    ],
  },
  {
    name: "Angry",
    emoji: "😠",
    probs: [
      { label: "Angry", pct: 68 },
      { label: "Disgust", pct: 13 },
      { label: "Fear", pct: 8 },
      { label: "Neutral", pct: 6 },
      { label: "Sad", pct: 4 },
      { label: "Happy", pct: 1 },
    ],
  },
];

export function EmotionDemo() {
  const [idx, setIdx] = useState(0);
  const preset = EMOTION_PRESETS[idx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {EMOTION_PRESETS.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setIdx(i)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              idx === i
                ? "bg-[#1e3a8a] text-white border-[#1e3a8a]"
                : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
            }`}
          >
            {p.emoji} {p.name}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-[140px_1fr] gap-4 items-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-col items-center justify-center rounded-xl bg-white border border-slate-200 p-4">
          <span className="text-5xl">{preset.emoji}</span>
          <span className="mt-2 text-xs font-mono font-semibold text-[#1e3a8a]">
            {preset.name} ({preset.probs[0].pct}%)
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5">48×48 grayscale CNN</span>
        </div>

        <div className="space-y-2.5">
          {preset.probs.map((item) => (
            <div key={item.label} className="grid grid-cols-[68px_1fr_36px] items-center gap-2 text-xs">
              <span className="font-medium text-slate-700">{item.label}</span>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 0.35 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#1e3a8a] to-[#0f766e]"
                />
              </div>
              <span className="font-mono text-slate-500 text-right">{item.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-600 flex items-center gap-1.5">
        <Cpu className="w-3.5 h-3.5 text-[#1e3a8a]" />
        Model benchmark: 61% validation accuracy across 7 emotion classes on FER2013 using TensorFlow, Keras & OpenCV.
      </p>
    </div>
  );
}

/* =========================================================
   6. AI Job Application Tracker Demo
========================================================= */
const INITIAL_APPS = [
  { company: "Google", role: "Data Analyst Intern", stage: "Interview", match: "92%" },
  { company: "Microsoft", role: "Graduate Engineer Trainee", stage: "Screening", match: "89%" },
  { company: "Infosys", role: "AI/ML Specialist", stage: "Applied", match: "87%" },
  { company: "Flipkart", role: "Product Data Analyst", stage: "Offer", match: "95%" },
];

export function JobTrackerDemo() {
  const [filter, setFilter] = useState("All");
  const [drafted, setDrafted] = useState(false);

  const visible = filter === "All" ? INITIAL_APPS : INITIAL_APPS.filter((a) => a.stage === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {["All", "Applied", "Screening", "Interview", "Offer"].map((stage) => (
          <button
            key={stage}
            onClick={() => setFilter(stage)}
            className={`px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition ${
              filter === stage
                ? "bg-[#1e3a8a] text-white border-[#1e3a8a]"
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {stage}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {visible.map((app) => (
          <div key={app.company} className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">{app.company}</p>
              <p className="text-xs text-slate-500">{app.role}</p>
            </div>
            <div className="text-right">
              <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-[#1e3a8a]">
                {app.stage}
              </span>
              <p className="text-[11px] font-mono text-teal-700 mt-1">Fit {app.match}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#1e3a8a]" />
            Gemini API — Tailored Follow-Up Draft
          </span>
          <button
            onClick={() => setDrafted(true)}
            className="text-xs font-semibold text-[#1e3a8a] hover:underline cursor-pointer"
          >
            {drafted ? "Regenerate" : "Generate Draft"}
          </button>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          {drafted
            ? "“Hi Hiring Team, following up on my application for the Graduate Engineer Trainee role. My recent internships in GenAI (Gemini/FastAPI), multilingual evaluation at IIT Delhi, and Power BI analytics (98% data accuracy) align closely with your team’s roadmap...”"
            : "Click Generate Draft to preview how historical application metrics guide tailored Gemini outreach content."}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   7. Kabadiwala Connect Demo (with real live link!)
========================================================= */
export function KabadiwalaDemo() {
  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { label: "Pickups Tracked", value: "1,240+" },
          { label: "E-Waste Recycled", value: "4.8 Tons" },
          { label: "Verified Collectors", value: "68" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
            <p className="text-xl font-bold font-display text-[#0f766e]">{item.value}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal-950">
            Smart India Hackathon 2026 — Live Deployment
          </p>
          <p className="text-xs text-teal-800 mt-1">
            Kabadiwala Connect is live on Render. Explore the full working e-waste tracking platform directly.
          </p>
        </div>
        <a
          href="https://kabadiwala-connect-h7ot.onrender.com/index.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f766e] text-white text-xs font-semibold hover:bg-teal-800 transition shrink-0"
        >
          Open Live App
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
