// ─────────────────────────────────────────────────────────────
//  All of your portfolio content lives here.
//  Edit this file and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Sanjeeth Rao",
  role: "Developer & Data Enthusiast",
  location: "Your City, Country",
  tagline:
    "I build thoughtful software and turn data into clear, useful insight.",
  email: "sanjeethrao82@gmail.com",
  resumeUrl: "", // e.g. "/resume.pdf" — put the PDF in /public
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
  ],
};

export type Project = {
  title: string;
  year: string;
  summary: string;
  description: string;
  tags: string[];
  link?: string; // live demo
  repo?: string; // source code
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Project One",
    year: "2026",
    summary: "A one-line summary of what this project is.",
    description:
      "A few sentences on the problem, your approach, and the outcome. Mention what you built, the tools you used, and anything you're proud of.",
    tags: ["Python", "Machine Learning"],
    repo: "https://github.com/your-username/project-one",
    featured: true,
  },
  {
    title: "Project Two",
    year: "2026",
    summary: "A one-line summary of what this project is.",
    description:
      "A few sentences on the problem, your approach, and the outcome.",
    tags: ["TypeScript", "Next.js"],
    link: "https://example.com",
    featured: true,
  },
  {
    title: "Project Three",
    year: "2025",
    summary: "A one-line summary of what this project is.",
    description:
      "A few sentences on the problem, your approach, and the outcome.",
    tags: ["SQL", "Data Analysis"],
    featured: true,
  },
];

// Shown on the "Information" page (résumé-style)
export const experience = [
  {
    period: "2025 — Present",
    title: "Your Role",
    org: "Company / Lab",
    detail: "What you worked on and the impact you had.",
  },
  {
    period: "2024 — 2025",
    title: "Previous Role",
    org: "Company / Lab",
    detail: "What you worked on and the impact you had.",
  },
];

export const education = [
  {
    period: "2023 — 2027",
    title: "B.S. in Your Major",
    org: "Your University",
    detail: "Relevant coursework, honors, or GPA.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "SQL"] },
  { group: "Tools", items: ["Git", "Pandas", "NumPy", "Matplotlib"] },
  { group: "Interests", items: ["Data Science", "Machine Learning", "Web"] },
];

// Shown on the "About" page — one string per paragraph
export const about = [
  "Hello — I'm Sanjeeth. Write a short introduction here: who you are, what you study or do, and what drives your work.",
  "Use a second paragraph for how you approach problems, the kind of projects you enjoy, or what you're learning right now.",
  "Close with something personal — hobbies, interests, or what you're looking for next.",
];
