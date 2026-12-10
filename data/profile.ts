// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Muhammad Taha Zahid",
  shortName: "Taha",
  handle: "realtahazahid",
  title: "Software Engineer",
  roles: [
    "Software Engineer",
    "System Design Engineer",
    "Cloud Engineer · AWS",
    "Full-Stack Developer",
    "AI / ML Builder",
  ],
  location: "Lahore, Pakistan",
  timezone: "Asia/Karachi",
  tagline:
    "I design and build secure, scalable, production-ready systems — from system architecture and cloud infrastructure on AWS to full-stack products and applied AI.",
  about: [
    "I'm a final-year Computer Science student at FAST NUCES Lahore, focused on system design, cloud engineering, distributed systems, machine learning and AI. I start every project with the architecture — how it scales, stays secure and holds up in production.",
    "Alongside university I've shipped software for real clients — a hospital management platform, legal-tech tools for lawyers, a restaurant management system and many more projects.",
  ],
  email: "tahazahid988@gmail.com",
  links: {
    github: "https://github.com/realtahazahid",
    linkedin: "https://www.linkedin.com/in/tahazahid114/",
    x: "https://x.com/tahazahid114",
  },
  // Optional: put resume.pdf inside /public and set this to "/resume.pdf"
  resume: "",
};

export const facts = [
  { label: "Based in", value: "Lahore, Pakistan" },
  { label: "Focus", value: "System design · Cloud · AI" },
  { label: "Languages", value: "English · Urdu" },
  { label: "Open to", value: "Internships & full-time roles" },
];

export const stats = [
  { value: "1st", label: "Web Hackathon" },
  { value: "3rd", label: "Global PBL 2026 · IoT & Metaverse" },
  { value: "5", label: "Certifications incl. AWS" },
];

export type Project = {
  title: string;
  kicker: string;
  description: string;
  stack: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Qanoon Sathi",
    kicker: "Final Year Project · AI / RAG",
    description:
      "A multilingual, AI-assisted web app that gives people in Punjab clear legal information and support guidance on domestic-violence law. Built on a curated legal corpus, multilingual embeddings and an agentic retrieval workflow.",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Chroma", "LangGraph"],
    featured: true,
    accent: "#c6f432",
  },
  {
    title: "Amina Hospital Management",
    kicker: "Client project · Healthcare",
    description:
      "Hospital software for Amina Hospital, Chichawatni — secure role-based portals for owner, receptionist and doctor, a patient registry with MR numbers, queuing and consultation invoicing.",
    stack: ["Next.js", "TypeScript", "SQL", "Tailwind", "CI/CD"],
    github: "https://github.com/realtahazahid/ahmad-hospital-management",
    live: "https://ahmad-hospital-management.vercel.app",
    featured: true,
    accent: "#7cc7ff",
  },
  {
    title: "Justice System",
    kicker: "Legal-tech · Security",
    description:
      "A secure legal case-management system for lawyers with case tracking, hearings, fee management and full audit logs.",
    stack: ["TypeScript", "Auth", "Audit logging"],
    github: "https://github.com/realtahazahid/justice-system",
    accent: "#b69cff",
  },
  {
    title: "TahaDetectionSystem",
    kicker: "Information Security",
    description:
      "An intrusion and tamper detection system for Windows that monitors file integrity and flags suspicious changes.",
    stack: ["Python", "Hashing", "Windows", "IDS"],
    github: "https://github.com/realtahazahid/TahaDetectionSystem",
    accent: "#ff8a65",
  },
  {
    title: "LawCase Manager",
    kicker: "Legal-tech",
    description:
      "A lightweight management tool for lawyers to organise clients, cases and upcoming dates in one place.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/realtahazahid/lawcase-manager",
    accent: "#ffd166",
  },
];

export const experience = [
  {
    role: "Former Director & Founder",
    org: "Nexvect",
    period: "Former",
    points: ["Founded and led Nexvect, a B2B technology startup."],
  },
  {
    role: "Full-Stack Developer",
    org: "Client projects",
    period: "Alongside studies",
    points: [
      "Built and deployed a hospital management system with role-based access, patient registry and invoicing for a hospital in Chichawatni.",
      "Developed legal-tech software for lawyers: case tracking, hearings, fees and audit trails.",
      "Delivered a restaurant management project for a real client.",
    ],
  },
  {
    role: "Cloud Infrastructure Intern",
    org: "TMC (TallyMarks Consulting)",
    period: "Jun 2025 — Aug 2025",
    points: [
      "Helped manage and maintain cloud infrastructure, with hands-on server administration and IT operations.",
      "Worked with cloud platforms, server configuration and infrastructure monitoring.",
      "Collaborated with the IT team to troubleshoot issues and support daily operations.",
    ],
  },
  {
    role: "Head of Marketing",
    org: "FAST Business Club",
    period: "Oct 2024 — May 2025",
    points: ["Led marketing and branding initiatives for the club."],
  },
  {
    role: "Deputy Head Marketing · Volunteer",
    org: "SOFTEC",
    period: "Aug 2023 — Apr 2025",
    points: [
      "Planned and executed marketing campaigns for SOFTEC events, coordinated volunteers and managed content creation.",
    ],
  },
];

export const awards = [
  { title: "1st Position", detail: "Web Hackathon" },
  { title: "3rd Position", detail: "Global PBL 2026 — IoT & Metaverse" },
];

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "AWS Academy Graduate — Cloud Foundations",
  "System Design Fundamentals",
  "Internet of Things (IoT) — Hands-on Training",
  "Metaverse — Certificate of Completion",
];

export const skills = [
  {
    group: "System Design",
    items: ["System design", "Scalable architecture", "Distributed systems", "Security / IDS", "IoT"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "Server administration", "Infra monitoring", "Linux"],
  },
  {
    group: "Full-Stack",
    items: ["Next.js", "React", "TypeScript", "FastAPI", "PostgreSQL"],
  },
  {
    group: "AI & ML",
    items: ["RAG pipelines", "Vector DBs", "LangGraph", "AI automation"],
  },
];

export const marquee = [
  "System Design",
  "AWS",
  "Next.js",
  "TypeScript",
  "Distributed Systems",
  "Python",
  "PostgreSQL",
  "IoT",
  "LangGraph",
  "AI Automation",
  "Linux",
];

export const education = [
  {
    school: "FAST NUCES",
    full: "National University of Computer and Emerging Sciences, Lahore",
    degree: "BS Computer Science",
    period: "2023 — 2027",
  },
  {
    school: "UTeM",
    full: "Universiti Teknikal Malaysia Melaka",
    degree: "Summer School — AI, Metaverse, IoT",
    period: "Jul — Aug 2026",
  },
];
