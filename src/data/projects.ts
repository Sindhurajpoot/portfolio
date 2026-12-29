export type DemoKind =
  | "rag"
  | "health"
  | "emotion"
  | "job-tracker"
  | "online-judge"
  | "drone"
  | "kabadiwala";

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: "AI / GenAI" | "Computer Vision" | "Full-Stack" | "Data & Cloud";
  description: string;
  highlights: string[];
  image?: string;
  github: string;
  liveUrl?: string;
  featured: boolean;
  demoKind: DemoKind;
  tech: string[];
  metrics: string;
  status: string;
}

export const projects: ProjectItem[] = [
  {
    id: 1,
    slug: "multi-agent-rag",
    title: "Multi-Agent RAG Research Assistant",
    subtitle: "Citation-backed arXiv synthesis with automated critic verification",
    category: "AI / GenAI",
    description:
      "Developed a multi-agent retrieval-augmented generation system that synthesizes arXiv papers into citation-backed answers, paired with an automated critic agent that verifies every claim against retrieved source chunks.",
    highlights: [
      "ChromaDB semantic indexing & multi-query retrieval pipeline",
      "Synthesizer agent generates grounded answers with inline paper citations",
      "Automated critic agent flags unsupported claims & computes faithfulness scores",
    ],
    github: "https://github.com/Sindhurajpoot/AI-research-Agent",
    featured: true,
    demoKind: "rag",
    tech: ["Python", "FastAPI", "ChromaDB", "LLM", "RAG"],
    metrics: "Multi-Agent · Verified Citations",
    status: "Resume Flagship",
  },
  {
    id: 2,
    slug: "drone-landing",
    title: "Autonomous Drone Landing on Moving Platforms",
    subtitle: "Vision-based YOLO + LSTM/GRU trajectory + FSM decision pipeline",
    category: "Computer Vision",
    description:
      "Building a modular autonomous landing pipeline combining YOLO object detection, multi-frame tracking, LSTM/GRU trajectory prediction of moving landing pads, and finite-state-machine decision logic validated in simulation.",
    highlights: [
      "Real-time pad localization via YOLO detection and temporal object tracking",
      "LSTM/GRU sequence model forecasts moving platform trajectory",
      "Deterministic FSM manages SEARCH → TRACK → APPROACH → LAND phases",
    ],
    github: "https://github.com/Sindhurajpoot/Autonoumous_Drone_final_Year_Project",
    featured: false,
    demoKind: "drone",
    tech: ["Python", "PyTorch", "OpenCV", "YOLO", "LSTM/GRU"],
    metrics: "Simulation Validated",
    status: "Final Year Project",
  },
  {
    id: 3,
    slug: "online-judge",
    title: "Online Judge",
    subtitle: "Multi-tier coding platform with Dockerized execution & analytics",
    category: "Full-Stack",
    description:
      "Full-stack, multi-tier coding platform featuring multi-language code execution tracking, competitive leaderboard, usage analytics dashboard, and JWT-based authentication.",
    highlights: [
      "Sandboxed multi-language code execution using Docker containers",
      "JWT-protected REST APIs with MongoDB submission history",
      "Real-time leaderboard and problem-solving usage analytics",
    ],
    image: "/projects/onlinejudge.png",
    github: "https://github.com/Sindhurajpoot/online-judge",
    featured: false,
    demoKind: "online-judge",
    tech: ["React", "Node.js", "MongoDB", "Docker", "JWT"],
    metrics: "Full-Stack · Sandboxed",
    status: "Completed",
  },
  {
    id: 4,
    slug: "ai-health-guardian",
    title: "AI Health Guardian",
    subtitle: "Symptom & emotion risk prediction with real-time recommendations",
    category: "AI / GenAI",
    description:
      "Analyzes symptom inputs and emotional state data to predict health risk levels and surface actionable, real-time recommendations through an end-to-end insight-to-action pipeline.",
    highlights: [
      "Multi-signal triage combining symptom severity and emotional cues",
      "Structured risk scoring (Low / Moderate / High) with guidance",
      "Clean end-to-end ML inference and actionable recommendation workflow",
    ],
    image: "/projects/health.png",
    github: "https://github.com/Sindhurajpoot/Health_AI",
    featured: false,
    demoKind: "health",
    tech: ["Python", "Machine Learning", "Data Analysis", "OpenCV"],
    metrics: "End-to-End Pipeline",
    status: "Completed",
  },
  {
    id: 5,
    slug: "emotion-detection",
    title: "Emotion Detection (FER2013)",
    subtitle: "CNN facial emotion recognition reaching 61% accuracy",
    category: "Computer Vision",
    description:
      "Convolutional Neural Network facial emotion recognition model trained on the FER2013 dataset with preprocessing, feature extraction, and hyperparameter optimization reaching 61% accuracy across 7 emotion classes.",
    highlights: [
      "Trained on 35,000+ grayscale facial images from FER2013",
      "Data augmentation, batch normalization & dropout tuning",
      "Real-time webcam face cropping and classification via OpenCV",
    ],
    image: "/projects/emotion.png",
    github: "https://github.com/Sindhurajpoot/Emotion_detection",
    featured: false,
    demoKind: "emotion",
    tech: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN"],
    metrics: "61% FER2013 Accuracy",
    status: "Completed",
  },
  {
    id: 6,
    slug: "ai-job-tracker",
    title: "AI Job Application Tracker",
    subtitle: "Cloud Run pipeline monitor & Gemini-powered tailored outreach",
    category: "Data & Cloud",
    description:
      "Developed a cloud-deployed platform on Google Cloud Run that monitors job application pipeline status and leverages historical application data to generate tailored content with the Gemini API.",
    highlights: [
      "Visual pipeline tracking across Applied, Screening, Interview & Offer",
      "Uses historical application insights to personalize follow-ups",
      "Containerized deployment on GCP Cloud Run with Gemini API",
    ],
    github: "https://github.com/Sindhurajpoot",
    featured: false,
    demoKind: "job-tracker",
    tech: ["GCP", "Gemini API", "Cloud Run", "Python", "Data Analytics"],
    metrics: "Cloud Run · Gemini",
    status: "Completed",
  },
  {
    id: 7,
    slug: "kabadiwala-connect",
    title: "Kabadiwala Connect",
    subtitle: "SIH 2026 selectee — e-waste tracking & collection platform",
    category: "Full-Stack",
    description:
      "Smart India Hackathon 2026 college-level selected platform enabling transparent e-waste tracking, doorstep pickup requests, and recycler coordination for responsible disposal.",
    highlights: [
      "Live deployed web application on Render",
      "Connects households with verified local e-waste collectors",
      "Tracks disposal categories, pickup status & recycling impact",
    ],
    github: "https://github.com/Sindhurajpoot",
    liveUrl: "https://kabadiwala-connect-h7ot.onrender.com/index.html",
    featured: false,
    demoKind: "kabadiwala",
    tech: ["Web Development", "UI/UX", "Tracking Platform", "SIH 2026"],
    metrics: "Live Deployment · SIH '26",
    status: "Live",
  },
  {
    id: 8,
    slug: "traffic-detection",
    title: "Traffic Detection",
    subtitle: "Real-time vehicle detection & counting with line-crossing logic",
    category: "Computer Vision",
    description:
      "Computer vision system for real-time vehicle detection and traffic counting using OpenCV and line-crossing logic across video streams.",
    highlights: [
      "Real-time vehicle detection and bounding-box tracking",
      "Line-crossing counting pipeline for flow estimation",
      "Built cleanly with Python and OpenCV",
    ],
    image: "/projects/traffic.png",
    github: "https://github.com/Sindhurajpoot/simple_traffic_detection_project",
    featured: false,
    demoKind: "drone",
    tech: ["Python", "OpenCV", "Computer Vision"],
    metrics: "Real-Time Counting",
    status: "Completed",
  },
  {
    id: 9,
    slug: "netflix-clone",
    title: "Netflix Clone Website",
    subtitle: "Responsive streaming UI built with HTML & CSS",
    category: "Full-Stack",
    description:
      "Responsive Netflix-inspired interface featuring hero banners, media rows, and modern layout styling built cleanly with HTML and CSS.",
    highlights: [
      "Responsive grid and flex-based streaming rows",
      "Clean hero banner and dark media UI polish",
      "Pure semantic HTML5 & CSS3 implementation",
    ],
    image: "/projects/netflix.png",
    github: "https://github.com/Sindhurajpoot/Netflix_clone_website",
    featured: false,
    demoKind: "job-tracker",
    tech: ["HTML", "CSS", "Responsive UI"],
    metrics: "Frontend Showcase",
    status: "Completed",
  },
];
