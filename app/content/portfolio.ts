// Keep portfolio content here. The page renders new entries automatically.
export const profile = {
  name: "Ananay Chaudhry",
  location: "Noida, India",
  github: "https://github.com/ZelWolf",
  linkedin: "https://www.linkedin.com/in/ananaychaudhry/",
  roles: ["AI engineer", "Backend", "Automation"],
  introduction:
    "I build LLM applications, APIs, and the workflows that connect them. Comfortable in a Linux terminal. Happiest when there’s something to figure out.",
};

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  repository?: string;
  live?: string;
  note: string;
  image?: { src: string; alt: string };
};

export const flagship = {
  name: "Sentinel",
  subtitle: "Company policy RAG for LLM security",
  repository: "https://github.com/ZelWolf/ai-trust-gateway",
  description:
    "A security gateway that evaluates LLM requests against a company’s own policies. It combines deterministic data protection with intent classification, policy retrieval, and an LLM judge before a request reaches the application’s model.",
  technologies: [
    "Python",
    "FastAPI",
    "LangGraph",
    "Policy RAG",
    "ChromaDB",
    "FastEmbed",
    "Groq",
    "Docker",
  ],
  capabilities: [
    {
      title: "Company policy knowledge base",
      description:
        "Chunks and embeds company policy documents with FastEmbed. ChromaDB retrieves the relevant passages for the classified request intent.",
    },
    {
      title: "Conditional LangGraph workflow",
      description:
        "Presidio and rules redact PII or stop exposed credentials first. Benign intents take a fast path; requests needing policy analysis go to retrieval and a separate safeguard judge.",
    },
    {
      title: "Policy grounded enforcement",
      description:
        "The judge evaluates the request against retrieved rules. The gateway allows, redacts, or blocks it, with asynchronous SQLite audit logs and a Streamlit monitoring dashboard.",
    },
  ],
  metrics: [
    { value: "150", label: "evaluation cases" },
    { value: "96.7%", label: "decision accuracy" },
    { value: "17.9 ms", label: "average layer 1 latency" },
  ],
};

export const projects: Project[] = [
  {
    id: "zeltrail",
    name: "ZelTrail",
    category: "Productivity tool",
    description:
      "A personal workspace for tasks, focus sessions, and habits. A journal, calendar, and focus timer with data saved on your device.",
    technologies: ["JavaScript", "Local storage", "Web APIs"],
    repository: "https://github.com/ZelWolf/zeltrailfocus",
    live: "https://zeltrailfocus.vercel.app/",
    note: "No account. Your time, your territory.",
  },
  {
    id: "sentimentscope",
    name: "SentimentScope",
    category: "Machine learning",
    description:
      "A Transformer trained from random weights to classify IMDb reviews. Built the attention layers, training loop, and evaluation pipeline in PyTorch.",
    technologies: ["PyTorch", "Transformers", "NLP"],
    repository: "https://github.com/ZelWolf/movie_sentiment_analysis",
    note: "75.9% test accuracy across 25,000 reviews.",
  },
  {
    id: "zelwolf",
    name: "ZelWolf tools",
    category: "Independent software",
    description:
      "File conversion, developer utilities, and small tools for everyday work. Built to run in the browser, without ads or account walls.",
    technologies: ["Browser tools", "File processing", "Privacy"],
    live: "https://zelwolf.com",
    note: "Small tools. Less friction.",
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Dream Property Guru Limited",
    period: "Oct to Nov 2026",
    type: "Freelance",
    location: "Remote, UK",
    summary:
      "Modernized a WordPress property platform with Next.js, React, and a Laravel backend. Took features from API integration through deployment, using AI coding tools with manual review.",
    points: [
      "Shipped radius search, property filters, HubSpot integration, and technical SEO.",
      "Reduced featured property load time by 49.7% in development benchmarks through caching and request optimization.",
    ],
    technologies: ["Next.js", "React", "REST APIs", "Laravel integration"],
  },
  {
    role: "Machine Learning Intern",
    company: "Pratinik Infotech",
    period: "Jun to Aug 2025",
    type: "Internship",
    location: "Remote, India",
    summary:
      "Built an NLP pipeline to organize 78,312 unlabeled support tickets into five categories for automated routing.",
    points: [
      "Combined TF-IDF, NMF, and part of speech tagging to create training labels.",
      "Trained an XGBoost classifier with a 0.91 F1 score and 6.5 ms inference latency in project evaluation.",
    ],
    technologies: ["Python", "NLP", "scikit-learn", "XGBoost"],
  },
];

export const skills = [
  {
    title: "AI & machine learning",
    items: [
      "PyTorch",
      "Transformers",
      "LangChain",
      "LangGraph",
      "RAG",
      "ChromaDB",
      "Presidio",
      "scikit-learn",
    ],
  },
  {
    title: "Backend & data",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "SQL",
      "PostgreSQL",
      "Pydantic",
      "Pandas",
    ],
  },
  {
    title: "Automation & systems",
    items: [
      "Linux",
      "Bash",
      "Docker",
      "Git",
      "GitHub Actions",
      "Apache Airflow",
      "Azure",
    ],
  },
  {
    title: "Web & interfaces",
    items: ["JavaScript", "React", "Next.js", "TypeScript", "Streamlit"],
  },
  {
    title: "AI development tools",
    items: ["OpenAI Codex", "Claude Code", "Cursor"],
  },
];

export type CredentialBrand =
  "microsoft" | "aws" | "astronomer" | "google" | "datacamp";
export type Credential = {
  title: string;
  issuer: string;
  detail: string;
  brand: CredentialBrand;
  featured?: boolean;
  href?: string;
};

export const credentials: Credential[] = [
  {
    title: "AI Cloud Developer Associate",
    issuer: "Microsoft",
    detail: "Microsoft Certified · AI 200",
    brand: "microsoft",
    featured: true,
  },
  {
    title: "AWS AI & ML Scholar 2026",
    issuer: "AWS & Udacity",
    detail: "Top 4.5% of 100,000 applicants · Awarded a Udacity nanodegree",
    brand: "aws",
    featured: true,
  },
  {
    title: "AI Orchestration Fundamentals",
    issuer: "Astronomer",
    detail: "Certified · December 2026",
    brand: "astronomer",
    href: "/certificates/ai-orchestration.pdf",
  },
  {
    title: "Apache Airflow",
    issuer: "Astronomer",
    detail: "Workflow orchestration certification",
    brand: "astronomer",
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    detail: "Course certificate",
    brand: "google",
  },
  {
    title: "SQL Associate",
    issuer: "DataCamp",
    detail: "Associate certification",
    brand: "datacamp",
  },
];

// Add published contributions here. Leave empty until there is something to link.
// The section and navigation item appear automatically when this list has entries.
export type Contribution = {
  title: string;
  repository: string;
  href: string;
  summary: string;
  date: string;
  type: "Pull request" | "Issue" | "Documentation";
};
export const contributions: Contribution[] = [];

export const navigation = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "credentials", label: "Credentials" },
  ...(contributions.length
    ? [{ id: "open-source", label: "Open source" }]
    : []),
];
