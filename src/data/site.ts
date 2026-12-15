// ─────────────────────────────────────────────────────────────
//  All of your portfolio content lives here.
//  Edit this file and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Sanjeeth Rao",
  fullName: "Gona Venkata Sanjeeth Rao",
  initials: "SR",
  role: "Data & AI Systems",
  location: "Jersey City, NJ",
  headline: "Turning messy business data into clear dashboards and practical AI tools",
  tagline:
    "I turn messy business data into clear dashboards, reliable pipelines, and practical AI tools.",
  available: "Open to full-time roles",
  email: "gvsanjeeth11@gmail.com",
  resumeUrl: "/Sanjeeth_Rao_Resume.pdf", // PDF lives in /public
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sanjeeth-rao-0bb204266" },
  ],
};

export type Shot = { src: string; alt: string; w: number; h: number };

export type Project = {
  title: string;
  name: string; // short name shown as the small label
  year: string;
  summary: string;
  description: string;
  highlights?: string[];
  metrics?: { value: string; label: string }[];
  tags: string[];
  images: Shot[]; // files in /public — first one is the cover
  link?: string; // live demo
  repo?: string; // source code
  featured?: boolean;
};

const dash = (file: string, alt: string): Shot => ({
  src: `/projects/hotel/${file}.png`,
  alt,
  w: 1600,
  h: 1000,
});

const spend = (file: string, alt: string, w = 1915, h = 1000): Shot => ({
  src: `/projects/spendlens/${file}.png`,
  alt,
  w,
  h,
});

export const projects: Project[] = [
  {
    title: "SpendLens AI",
    name: "Intelligent Expense Tracking Agent",
    year: "2026",
    summary:
      "An AI expense tracker that reads receipt photos and PDF invoices, checks every amount to the cent, and answers questions about your spending.",
    description:
      "A full-stack app built as my FE524 final project at Stevens. Each receipt goes through image preprocessing, OCR, handwriting recognition and a multimodal LLM that returns structured JSON. Python then validates every amount to the cent, and a person reviews and confirms the record. Confirmed receipts feed SQL dashboards and a RAG assistant whose answers are checked number by number against the database before they are shown.",
    highlights: [
      "Five-stage pipeline: OpenCV preprocessing, Tesseract OCR, TrOCR handwriting recognition, a multimodal LLM with Structured Outputs, and deterministic Decimal validation in integer cents.",
      "RAG assistant built on ChromaDB embeddings and 11 SQL function-calling tools, with backend checks on every number, every cited receipt, and questions the data can't answer.",
      "Benchmarked OCR + regex, LLM-only and hybrid pipelines on a labeled receipt set: the AI pipelines read 90% of totals exactly versus 60% for regex rules, and flagged the unreadable receipt instead of guessing.",
      "Chatbot evaluation: 100% numerical accuracy and source attribution, correct abstention when no records match, and a prompt injection printed on a receipt was ignored.",
      "Cut LLM input tokens by up to 40% with prompt caching, compact tool output, and skipping redundant model calls.",
    ],
    metrics: [
      { value: "100%", label: "Chatbot numerical accuracy" },
      { value: "11", label: "SQL function-calling tools" },
      { value: "40%", label: "Fewer LLM input tokens" },
    ],
    tags: ["Python", "FastAPI", "React", "OpenAI API", "RAG", "ChromaDB", "SQLite", "Tesseract", "TrOCR", "OpenCV"],
    images: [
      spend("overview", "Overview dashboard: KPIs, monthly spending, and spending by category", 1915, 1003),
      spend("analytics", "Analytics: monthly totals and receipts per month", 1914, 994),
      spend("assistant", "AI assistant grounded in confirmed receipts", 1914, 970),
      spend("evaluation", "AI evaluation: extraction pipelines compared against ground truth", 1555, 967),
      spend("expenses", "All expenses: searchable table with CSV export", 1915, 991),
    ],
    repo: "https://github.com/gvsanjeethrao-cpu/Spendlens",
  },
  {
    title: "Hotel Cancellation Intelligence",
    name: "Hotel Cancellation Analysis",
    year: "2025",
    summary:
      "An analytics and prediction dashboard that forecasts NYC hotel cancellations and the revenue they put at risk.",
    description:
      "An end-to-end project on 12,000 bookings with 31 features: exploratory analysis, a Random Forest model that scores every booking, an interactive React dashboard, and an AI chatbot that answers questions grounded in the data — evaluated with Galileo AI for groundedness and accuracy.",
    highlights: [
      "Identified the most influential cancellation drivers and estimated $5.4M in revenue loss out of $13.4M.",
      "Built a model that scores individual bookings so hotels can act early, with larger deposits or non-refundable rates.",
      "Created an interactive dashboard (FastAPI + React) with an integrated AI chatbot answering questions from the data.",
      "Evaluated the chatbot with Galileo AI for groundedness, accuracy, and truthfulness.",
    ],
    metrics: [
      { value: "12,000", label: "Bookings analyzed" },
      { value: "$5.4M", label: "Revenue at risk identified" },
      { value: "0.71", label: "Model AUC" },
    ],
    tags: ["Python", "Random Forest", "FastAPI", "React", "Claude API", "Galileo AI"],
    images: [
      dash("overview", "Dashboard overview — KPIs, monthly cancellation trend, and risk bands"),
      dash("analytics", "Cancellation rates by segment, lead time, deposit, and refund policy"),
      dash("revenue", "Revenue retained vs. lost by hotel"),
      dash("predict-result", "Live prediction for a single booking with top predictive factors"),
      dash("high-risk", "High-risk bookings table ranked by cancellation probability"),
    ],
    featured: true,
  },
  {
    title: "LLM-Based PDF Table Extraction",
    name: "PDF Table Extraction Pipeline",
    year: "2026",
    summary:
      "Extracts tables from unstructured PDFs and exports them as clean CSV — in the cloud or fully offline.",
    description:
      "Real-world PDFs mix text, images, and tables with constantly changing layouts. This pipeline uses large language models to find and rebuild those tables accurately, while keeping costs low enough to process large volumes of documents.",
    highlights: [
      "Designed prompts and processing logic that reach high extraction accuracy on low-cost models.",
      "Optimized token usage to minimize API costs, making it practical at scale.",
      "Built a fully offline version running a Qwen model on llama.cpp on a laptop CPU, with no cloud API or internet required.",
    ],
    tags: ["Python", "LLM APIs", "Qwen", "llama.cpp", "Prompt Engineering"],
    images: [
      { src: "/projects/pdf-pipeline.svg", alt: "Unstructured PDF tables converted into clean CSV", w: 1200, h: 600 },
    ],
  },
];

// Shown on the "Information" page (résumé-style)
export type Entry = {
  period: string;
  title: string;
  org: string;
  place?: string;
  detail: string;
  points?: string[];
};

export const experience: Entry[] = [
  {
    period: "Sep 2023 — Nov 2024",
    title: "Systems Designer",
    org: "Positive Solutions",
    detail:
      "Management consulting firm providing CXO services, dashboards, management information systems, and financial strategy to SMEs.",
    points: [
      "Defined key performance indicators that helped SME owners monitor company performance.",
      "Developed an analytical tool consolidating data from accounting, CRM, ERP, spreadsheets, and other systems.",
      "Validated, cleaned, and reconciled client data before use in dashboards and reports.",
      "Trained clients and internal users on dashboards, reports, and analytical systems.",
    ],
  },
  {
    period: "Dec 2022 — May 2023",
    title: "Intern",
    org: "Sreenidhi Spaces Pvt. Ltd.",
    place: "Hyderabad, India",
    detail: "Residential real estate development.",
    points: [
      "Supported the project management team with cost estimation and logistics for residential projects.",
      "Participated in meetings with prospective buyers and contractors.",
      "Drafted business correspondence and maintained Excel records.",
    ],
  },
];

export const education: Entry[] = [
  {
    period: "2025 — 2026",
    title: "Master's Degree",
    org: "Stevens Institute of Technology",
    place: "Hoboken, NJ",
    detail: "GPA: 3.89",
  },
  {
    period: "2019 — 2023",
    title: "B.Tech in Computer Science",
    org: "Mahindra École Centrale",
    place: "Hyderabad, India",
    detail: "",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming", items: ["Python", "SQL (MySQL)", "R", "HTML", "CSS"] },
  {
    group: "AI / Data",
    items: [
      "LLM APIs",
      "Local LLM Inference (Qwen, llama.cpp)",
      "Prompt Engineering",
      "Machine Learning",
      "Data Cleaning & Reconciliation",
    ],
  },
  { group: "Analytics & BI", items: ["Power BI", "Tableau", "Reactdb", "Microsoft Excel"] },
  {
    group: "Tools",
    items: ["Zoho CRM & ERP", "Microsoft Word & PowerPoint", "Windows", "macOS"],
  },
];

// Shown on the "About" page — one string per paragraph
export const about = [
  "I'm Sanjeeth, a computer science graduate now pursuing my Master's at Stevens Institute of Technology, working where data, business, and AI meet.",
  "Before Stevens, I spent over a year as a Systems Designer at Positive Solutions, a management consulting firm. I helped small and mid-sized businesses make sense of their numbers: defining the KPIs that mattered, pulling data together from accounting, CRM, and ERP systems, cleaning and reconciling it, and turning it into dashboards that owners actually used.",
  "Today I focus on practical AI: LLM pipelines that pull structured data out of messy documents, models that run fully offline on an ordinary laptop, and machine learning that turns raw data into decisions a business can act on.",
  "I'm based in Jersey City, NJ, and open to roles in data analytics, business intelligence, and applied AI.",
];
