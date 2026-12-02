export interface ScanRecord {
  id: string;
  date: string;
  fileName: string;
  roleTitle: string;
  atsScore: number;
  matchedCount: number;
  missingCount: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  summaryFeedback: string;
}

export interface ResumeDraft {
  id: string;
  savedAt: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  portfolio: string;
  summary: string;
  skills: string;
  education: string;
  exp1Title: string;
  exp1Company: string;
  exp1Date: string;
  rawExp1: string;
  bullets1: string[];
  exp2Title: string;
  exp2Company: string;
  exp2Date: string;
  rawExp2: string;
  bullets2: string[];
}

const SCANS_KEY = "resumate_scan_history_v1";
const DRAFTS_KEY = "resumate_resume_drafts_v1";

export const SAMPLE_JDS: { title: string; description: string }[] = [
  {
    title: "UI/UX Designer (Entry / Mid)",
    description:
      "We are hiring a UI/UX Designer proficient in Figma, wireframing, prototyping, user research, usability testing, design systems, responsive web design, accessibility (WCAG), and cross-functional collaboration with frontend developers.",
  },
  {
    title: "Full-Stack Developer (Next.js & Python)",
    description:
      "Seeking a Full-Stack Developer skilled in Next.js, React, TypeScript, Tailwind CSS, Python, FastAPI, REST APIs, PostgreSQL, Git, and cloud deployment on Vercel and Render. Experience with LLM APIs is a plus.",
  },
  {
    title: "Frontend React Developer",
    description:
      "Looking for a Frontend Engineer with strong JavaScript/TypeScript fundamentals, React hooks, state management, responsive CSS/Tailwind, performance optimization, and REST API integration.",
  },
  {
    title: "Python Backend & AI Engineer",
    description:
      "Hiring a Backend Developer experienced with Python 3.11, FastAPI, Pydantic, async APIs, PDF/text processing, LLM prompt engineering, caching strategies, and Docker/cloud deployment.",
  },
  {
    title: "Data Analyst (Fresher)",
    description:
      "Seeking a Data Analyst proficient in SQL, Python (Pandas, NumPy), Microsoft Excel, Power BI / Tableau dashboards, data cleaning, statistical reporting, and stakeholder presentation.",
  },
  {
    title: "Software Engineer Intern (B.Tech CSE)",
    description:
      "B.Tech CSE internship role requiring Data Structures & Algorithms, OOP, Git/GitHub, SQL basics, web development (HTML/CSS/JS or React), and strong debugging and teamwork skills.",
  },
];

export const SAMPLE_PROFILES: Omit<ResumeDraft, "id" | "savedAt">[] = [
  {
    name: "Khyati Deep",
    role: "UI/UX Designer",
    email: "khyati.deep@example.com",
    phone: "+91 9876543210",
    portfolio: "behance.net/khyatideep",
    summary:
      "Creative and detail-oriented UI/UX Designer with hands-on experience in wireframing, prototyping, and user research. Passionate about translating complex user problems into intuitive, accessible, and visually appealing digital experiences.",
    skills:
      "Figma, Adobe Creative Suite, Wireframing, Prototyping, User Research, Interaction Design, Design Systems, HTML/CSS",
    education:
      "B.Tech in Computer Science Engineering (7th Semester)\nCRSSIET, Jhajjar | 2023 - 2027\nCGPA: 8.5/10",
    exp1Title: "UI/UX Design Intern",
    exp1Company: "Creative Orion Studio",
    exp1Date: "Fall 2025 - Present",
    rawExp1:
      "Worked as a UI/UX design intern at Creative Orion Studio. Created wireframes and prototypes for client projects and improved the overall user journey.",
    bullets1: [
      "Spearheaded the redesign of user interfaces during internship at Creative Orion Studio, enhancing overall usability and user satisfaction.",
      "Developed high-fidelity prototypes and wireframes using Figma to effectively communicate design concepts to stakeholders.",
      "Conducted user research and translated qualitative insights into intuitive, user-centric digital experiences.",
    ],
    exp2Title: "PHP Development Intern",
    exp2Company: "V-Software",
    exp2Date: "Summer 2025",
    rawExp2:
      "I assisted in developing web apps using PHP and MySQL. I worked with senior devs to fix backend bugs and made responsive front-end parts.",
    bullets2: [
      "Assisted in the development and maintenance of dynamic web applications using PHP and MySQL.",
      "Collaborated with senior developers to troubleshoot backend bugs, improving application uptime by 15%.",
      "Designed responsive front-end components using HTML, CSS, and basic JavaScript to integrate with backend APIs.",
    ],
  },
  {
    name: "Jaya Singh",
    role: "Full-Stack Developer",
    email: "jaya.singh@example.com",
    phone: "+91 9811223344",
    portfolio: "github.com/jayasingh-dev",
    summary:
      "Results-driven Full-Stack Developer specializing in Next.js, TypeScript, Python FastAPI, and AI API integration. Experienced in translating Figma prototypes into responsive, production-deployed web applications.",
    skills:
      "Next.js, React, TypeScript, Tailwind CSS, Python, FastAPI, REST APIs, Groq LLM, Git, Vercel, Render",
    education:
      "B.Tech in Computer Science Engineering (7th Semester)\nCRSSIET, Jhajjar | 2023 - 2027\nCGPA: 8.6/10",
    exp1Title: "Full-Stack Project Lead",
    exp1Company: "ResuMate AI (Academic Project)",
    exp1Date: "Aug 2026 - Present",
    rawExp1:
      "Built frontend in Next.js and backend in FastAPI with Groq AI and SHA-256 caching, deployed on Vercel and Render.",
    bullets1: [
      "Engineered a decoupled full-stack AI web application using Next.js, Tailwind CSS, and Python FastAPI.",
      "Implemented SHA-256 response caching and deterministic LLM prompting to eliminate ATS score variance and cut repeat latency below 70ms.",
      "Automated cloud deployments across Vercel and Render with pinned Python 3.11 runtime dependencies.",
    ],
    exp2Title: "Web Development Trainee",
    exp2Company: "TechBridge Labs",
    exp2Date: "Summer 2025",
    rawExp2:
      "Developed responsive web pages, REST API integrations, and performed cross-browser testing.",
    bullets2: [
      "Built modular React UI components and responsive dashboards from Figma handoff specifications.",
      "Integrated asynchronous REST endpoints with error handling and loading state management.",
      "Validated API schemas using FastAPI Swagger UI and Chrome DevTools across desktop and mobile viewports.",
    ],
  },
];

export function getScanHistory(): ScanRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(SCANS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveScanRecord(record: Omit<ScanRecord, "id" | "date">): ScanRecord {
  const newRec: ScanRecord = {
    ...record,
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
  };
  const updated = [newRec, ...getScanHistory()].slice(0, 25);
  localStorage.setItem(SCANS_KEY, JSON.stringify(updated));
  return newRec;
}

export function deleteScanRecord(id: string): ScanRecord[] {
  const updated = getScanHistory().filter((r) => r.id !== id);
  localStorage.setItem(SCANS_KEY, JSON.stringify(updated));
  return updated;
}

export function clearScanHistory(): void {
  localStorage.removeItem(SCANS_KEY);
}

export function seedDemoScans(): ScanRecord[] {
  const demo: ScanRecord[] = [
    {
      id: "demo-1",
      date: "Dec 1, 2026, 11:20 AM",
      fileName: "Khyati_Deep_Resume.pdf",
      roleTitle: "UI/UX Designer (Entry / Mid)",
      atsScore: 86,
      matchedCount: 9,
      missingCount: 2,
      matchedKeywords: ["Figma", "Wireframing", "Prototyping", "User Research", "Interaction Design", "HTML/CSS"],
      missingKeywords: ["Usability Testing", "WCAG Accessibility"],
      summaryFeedback: "Strong alignment with core UI/UX design tools and prototyping fundamentals. Adding measurable usability testing metrics will elevate competitiveness.",
    },
    {
      id: "demo-2",
      date: "Dec 1, 2026, 2:45 PM",
      fileName: "Khyati_Deep_Resume.pdf",
      roleTitle: "Senior UI/UX Designer",
      atsScore: 70,
      matchedCount: 11,
      missingCount: 6,
      matchedKeywords: ["Figma", "Design Systems", "Prototyping", "User Research", "Wireframing"],
      missingKeywords: ["Leadership", "Design Strategy", "Mentorship", "Stakeholder Management"],
      summaryFeedback: "Solid UI/UX foundation and tool mastery, but lacks senior-level leadership and product strategy ownership expected for senior roles.",
    },
    {
      id: "demo-3",
      date: "Dec 2, 2026, 9:15 AM",
      fileName: "Jaya_Singh_FullStack.pdf",
      roleTitle: "Full-Stack Developer (Next.js & Python)",
      atsScore: 91,
      matchedCount: 10,
      missingCount: 1,
      matchedKeywords: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "REST APIs", "Vercel", "Render"],
      missingKeywords: ["PostgreSQL"],
      summaryFeedback: "Excellent full-stack match demonstrating end-to-end architecture, LLM integration, and production deployment readiness.",
    },
  ];
  localStorage.setItem(SCANS_KEY, JSON.stringify(demo));
  return demo;
}

export function getResumeDrafts(): ResumeDraft[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveResumeDraft(draft: Omit<ResumeDraft, "id" | "savedAt">): ResumeDraft {
  const newDraft: ResumeDraft = {
    ...draft,
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    savedAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
  };
  const updated = [newDraft, ...getResumeDrafts()].slice(0, 15);
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(updated));
  return newDraft;
}

export function deleteResumeDraft(id: string): ResumeDraft[] {
  const updated = getResumeDrafts().filter((d) => d.id !== id);
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(updated));
  return updated;
}