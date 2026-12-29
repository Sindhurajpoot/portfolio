export interface SkillCategory {
  title: string;
  subtitle: string;
  accent: "blue" | "teal" | "slate" | "amber" | "indigo";
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Data Analytics & Visualization",
    subtitle: "Turning raw structured datasets into executive-ready insights",
    accent: "blue",
    skills: [
      "Power BI",
      "Excel",
      "SQL",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Dashboards",
      "Performance Reporting",
      "Data Cleaning & Validation",
    ],
  },
  {
    title: "AI / Machine Learning",
    subtitle: "End-to-end modeling, computer vision, and generative AI systems",
    accent: "teal",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "CNNs",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "OpenCV",
      "LLMs",
      "RAG",
      "Hugging Face",
    ],
  },
  {
    title: "Programming & Software Development",
    subtitle: "Strong CS fundamentals paired with full-stack product delivery",
    accent: "indigo",
    skills: [
      "Python",
      "SQL",
      "C",
      "C++",
      "JavaScript",
      "Data Structures & Algorithms",
      "OOP",
      "REST APIs",
      "FastAPI",
      "React.js",
      "Node.js",
    ],
  },
  {
    title: "Automation & Cloud Tools",
    subtitle: "Reliable pipelines, containerized deployments, and developer tooling",
    accent: "slate",
    skills: [
      "Python Scripting",
      "Automated Data Pipelines",
      "JWT Authentication",
      "Docker",
      "Git / GitHub",
      "AWS",
      "GCP",
      "Linux",
      "CI/CD Fundamentals",
    ],
  },
  {
    title: "Professional Skills",
    subtitle: "Bridging technical execution and clear stakeholder communication",
    accent: "amber",
    skills: [
      "Analytical Thinking",
      "Problem Solving",
      "Clear Communication",
      "Teamwork",
      "Ownership",
      "Learning Agility",
    ],
  },
];
