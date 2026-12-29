import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Play, Send, Sparkles, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { profile, experiences } from "../../data/profile";
import { projects, type ProjectItem } from "../../data/projects";
import { achievements } from "../../data/research";

interface Message {
  id: number;
  role: "bot" | "user";
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface Props {
  onOpenDemo: (project: ProjectItem) => void;
  onOpenResume: () => void;
}

const QUICK_PROMPTS = [
  "Summarize Sindhu's internships",
  "Best AI/ML project to demo?",
  "Key achievements & hackathons",
  "Skills & tech stack",
  "How to contact or hire?",
];

export default function AskAssistant({ onOpenDemo, onOpenResume }: Props) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "bot",
      text: "Hi! I’m Sindhu’s interactive portfolio assistant. Ask me about her internships, projects, skills, achievements, or launch a live project demo directly.",
    },
  ]);

  const replyFor = (q: string): Omit<Message, "id" | "role"> => {
    const query = q.toLowerCase();

    if (query.includes("intern") || query.includes("experience") || query.includes("iit")) {
      return {
        text: `Sindhu has completed ${experiences.length} internships:\n• Generative AI Engineer Intern @ Blackbucks / Nasscom FutureSkills Prime (Gemini, FastAPI, Streamlit)\n• Research Intern @ MISN Lab, IIT Delhi (Python/SQL pipelines, Label Studio, Gondi/Bhili/Santali/Mundari evaluation)\n• Data Analytics Intern @ Mechatron Learning Hub (Power BI dashboards, 98% dataset accuracy).`,
        actionLabel: "View Experience Timeline",
        onAction: () => {
          navigate("/experience");
          setOpen(false);
        },
      };
    }

    if (query.includes("rag") || query.includes("demo") || query.includes("best") || query.includes("flagship")) {
      return {
        text: "Her flagship project is the Multi-Agent RAG Research Assistant (Python, FastAPI, ChromaDB, LLM) — it synthesizes arXiv papers into citation-backed answers with an automated critic agent verifying every claim.",
        actionLabel: "Launch RAG Interactive Demo",
        onAction: () => {
          onOpenDemo(projects[0]);
          setOpen(false);
        },
      };
    }

    if (query.includes("drone") || query.includes("yolo")) {
      return {
        text: "Her final year project is Vision-Based Autonomous Drone Landing on Moving Platforms using YOLO detection, object tracking, LSTM/GRU trajectory prediction, and FSM decision logic.",
        actionLabel: "Launch Drone Simulation",
        onAction: () => {
          onOpenDemo(projects[1]);
          setOpen(false);
        },
      };
    }

    if (query.includes("achieve") || query.includes("hackathon") || query.includes("rank") || query.includes("fellow")) {
      return {
        text: achievements
          .slice(0, 4)
          .map((a) => `• ${a.title}: ${a.metric}`)
          .join("\n") + "\n• Smart India Hackathon 2026 Selectee (Kabadiwala Connect)",
        actionLabel: "View All Achievements",
        onAction: () => {
          navigate("/research");
          setOpen(false);
        },
      };
    }

    if (query.includes("skill") || query.includes("stack") || query.includes("tech") || query.includes("power bi")) {
      return {
        text: "Core stack spans Data Analytics (Power BI, Excel, SQL, Pandas, NumPy), AI/ML (PyTorch, TensorFlow, OpenCV, LLMs, RAG, Hugging Face), Software (Python, C/C++, JavaScript, FastAPI, React, Node.js), and Tools (Docker, AWS, GCP, JWT, Git).",
        actionLabel: "Explore Skills Matrix",
        onAction: () => {
          navigate("/skills");
          setOpen(false);
        },
      };
    }

    if (query.includes("contact") || query.includes("hire") || query.includes("email") || query.includes("phone") || query.includes("resume")) {
      return {
        text: `Sindhu is open to Graduate Engineer Trainee (Data, AI/ML & Software) roles.\n• Email: ${profile.email}\n• Phone: ${profile.phone}\n• Location: ${profile.location}\n• CGPA: ${profile.cgpa} (${profile.degree})`,
        actionLabel: "Preview Resume PDF",
        onAction: () => {
          onOpenResume();
          setOpen(false);
        },
      };
    }

    return {
      text: `Sindhu Kumari is a final-year B.Tech AI & ML student (CGPA ${profile.cgpa}) with internships in GenAI, IIT Delhi research, and Power BI analytics. Try asking about her internships, flagship RAG demo, drone simulation, hackathons, or contact info!`,
      actionLabel: "Preview Resume PDF",
      onAction: () => {
        onOpenResume();
        setOpen(false);
      },
    };
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const answer = replyFor(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", text: trimmed },
      { id: Date.now() + 1, role: "bot", ...answer },
    ]);
    setInput("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating trigger */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#1e3a8a] hover:bg-[#1d4ed8] text-white text-sm font-semibold shadow-xl transition cursor-pointer"
      >
        {open ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-teal-300" />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask Portfolio AI"}</span>
        <MessageSquare className="w-4 h-4 sm:hidden" />
      </motion.button>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-6 z-50 w-[min(370px,92vw)] rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[520px]"
          >
            <div className="px-5 py-4 bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#0f766e] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-teal-200" />
                </span>
                <div>
                  <p className="text-sm font-bold font-display leading-tight">Ask Sindhu AI</p>
                  <p className="text-[10px] text-blue-100">Instant resume & demo guide</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-[#1e3a8a] text-white"
                        : "bg-white text-slate-700 border border-slate-200 shadow-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.actionLabel && m.onAction && (
                    <button
                      onClick={m.onAction}
                      className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200 hover:bg-teal-100 transition cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      {m.actionLabel}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Quick prompts */}
            <div className="px-3 py-2 border-t border-slate-200 bg-white flex gap-1.5 overflow-x-auto">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-[#eff6ff] hover:text-[#1e3a8a] transition cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, IIT Delhi..."
                className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900 outline-none focus:border-[#1e3a8a]"
              />
              <button
                type="submit"
                aria-label="Send"
                className="p-2.5 rounded-xl bg-[#1e3a8a] text-white hover:bg-[#1d4ed8] transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
