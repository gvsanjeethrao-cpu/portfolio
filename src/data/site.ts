// ─────────────────────────────────────────────────────────────
//  All of your portfolio content lives here.
//  Edit this file and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Sanjeeth Rao",
  fullName: "Gona Venkata Sanjeeth Rao",
  role: "Data & AI Systems",
  location: "Jersey City, NJ",
  tagline:
    "I turn messy business data into clear dashboards, reliable pipelines, and practical AI tools.",
  email: "gvsanjeeth11@gmail.com",
  resumeUrl: "", // e.g. "/resume.pdf" — put the PDF in /public
  timeZone: "America/New_York",
  available: "Open to roles · 2026",
  rotatingWords: ["dashboards", "pipelines", "AI tools", "decisions"],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sanjeeth-rao-0bb204266" },
  ],
};

// Animated counters on the home page
export const stats = [
  { value: 3.89, decimals: 2, prefix: "", suffix: "", label: "GPA at Stevens Institute of Technology" },
  { value: 5.4, decimals: 1, prefix: "$", suffix: "M", label: "Revenue loss surfaced by my cancellation model" },
  { value: 31, decimals: 0, prefix: "", suffix: "", label: "Features engineered into a single predictive model" },
  { value: 0, decimals: 0, prefix: "$", suffix: "", label: "Cloud cost to run my offline LLM pipeline" },
];

export type Project = {
  title: string;
  year: string;
  summary: string;
  description: string;
  highlights?: string[];
  tags: string[];
  images?: { src: string; alt: string }[]; // files in /public
  link?: string; // live demo
  repo?: string; // source code
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "LLM-Based PDF Table Extraction Pipeline",
    year: "2026",
    summary:
      "Extracts tables from unstructured PDFs and exports them as clean CSV, in the cloud or fully offline.",
    description:
      "Real-world PDFs mix text, images, and tables with constantly changing layouts. This pipeline uses large language models to find and rebuild those tables accurately, while keeping costs low enough to process large volumes of documents.",
    highlights: [
      "Designed prompts and processing logic that reach high extraction accuracy on low-cost models.",
      "Optimized token usage to minimize API costs, making it practical at scale.",
      "Built a fully offline version running a Qwen model on llama.cpp on a laptop CPU, with no cloud API or internet required.",
    ],
    tags: ["Python", "LLM APIs", "Qwen", "llama.cpp", "Prompt Engineering"],
    images: [{ src: "/projects/pdf-pipeline.svg", alt: "Unstructured PDF tables converted into clean CSV" }],
    featured: true,
  },
  {
    title: "Hotel Cancellation Analysis",
    year: "2026",
    summary:
      "Predicting NYC hotel cancellations and estimating $5.4M of revenue loss out of $13.4M.",
    description:
      "An end-to-end analytics project on a 31-feature booking dataset: from exploratory analysis to a predictive model, an interactive dashboard, and an AI chatbot that answers questions grounded in the data.",
    highlights: [
      "Used a Random Forest classifier and other ML techniques to identify the most influential cancellation drivers.",
      "Built a model that scores individual bookings so hotels can act early, with larger deposits or non-refundable rates.",
      "Created an interactive dashboard with an integrated AI chatbot answering questions from the data.",
      "Evaluated the chatbot with Galileo AI for groundedness, accuracy, and truthfulness.",
    ],
    tags: ["Python", "Machine Learning", "Random Forest", "React", "AI Chatbot"],
    images: [
      { src: "/projects/revenue_loss_by_zone.png", alt: "Estimated revenue loss by NYC zone" },
      { src: "/projects/cancellation_rate_by_lead_time_bucket.png", alt: "Cancellation rate by booking lead time" },
    ],
    featured: true,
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
