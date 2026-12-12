export interface PortfolioMetadata {
  githubUrl?: string;
  highlights?: string[];
  role?: string;
  period?: string;
  category?: string;
  badge?: string;
  track?: string;
}

export interface PortfolioItem {
  id: number;
  viewCount: number;
  servicePrice: number;
  performanceScore: number;
  itemCode: string;
  title: string;
  description: string;
  isAvailable: boolean;
  publishedDate: string;
  demoSlot: string;
  lastUpdated: string;
  createdAt: string;
  publicUuid: string;
  metadata: PortfolioMetadata;
  techStack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  code: string;
  summary: string;
  stack: string[];
  accent: "cyan" | "amber" | "neutral";
  previewTag: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    viewCount: 480,
    servicePrice: 15000.0,
    performanceScore: 97.0,
    itemCode: "PRT-000001",
    title: "MediFlow Healthcare Portal",
    description:
      "Built the React and Vite frontend (OverviewPage, PatientsPage, RegisterPage, AuthContext, and patient workflow views) while a teammate handled the backend API.",
    isAvailable: true,
    publishedDate: "2026-12-05",
    demoSlot: "10:30:00",
    lastUpdated: "2026-12-10T18:15:00",
    createdAt: "2026-12-05T10:30:00Z",
    publicUuid: "11111111-1111-4111-8111-111111111101",
    metadata: {
      githubUrl: "https://github.com/christo-jr/mediflow-frontend",
      highlights: [
        "OverviewPage, PatientsPage & RegisterPage",
        "AuthContext & patient workflow views",
      ],
      role: "Frontend Developer",
      period: "2026 — PRESENT",
      category: "Collaborative Team Build",
      badge: "FRONTEND ARCHITECTURE",
      track: "Collaborative Team Build",
    },
    techStack: ["React", "JavaScript", "Vite", "REST API"],
  },
  {
    id: 2,
    viewCount: 320,
    servicePrice: 10000.0,
    performanceScore: 99.0,
    itemCode: "PRT-000002",
    title: "OldSchool Multi-Page App",
    description:
      "Multi-route React and TypeScript app (Home, Services, About, Contact) built with Tailwind CSS, React Router, and custom neon tunnel and wave visuals.",
    isAvailable: true,
    publishedDate: "2026-12-09",
    demoSlot: "16:00:00",
    lastUpdated: "2026-12-11T09:00:00",
    createdAt: "2026-12-09T16:00:00Z",
    publicUuid: "11111111-1111-4111-8111-111111111102",
    metadata: {
      githubUrl: "https://github.com/christo-jr",
      highlights: [
        "Home, Services, About & Contact routes",
        "Custom neon tunnel and wave visuals",
      ],
      role: "Frontend Practice",
      period: "2026 — DEC",
      category: "Classwork / React + TS Module",
      badge: "CLASSWORK / REACT + TS MODULE",
      track: "Multi-Route React + TS",
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "React Router"],
  },
  {
    id: 3,
    viewCount: 190,
    servicePrice: 5000.0,
    performanceScore: 95.5,
    itemCode: "PRT-000003",
    title: "reactflash-user Interactive Quiz App",
    description:
      "10-question interactive web development MCQ quiz built with React, Vite, custom CSS (index.css), and localStorage state persistence with instant green/red answer feedback.",
    isAvailable: true,
    publishedDate: "2026-12-08",
    demoSlot: "17:30:00",
    lastUpdated: "2026-12-09T20:00:00",
    createdAt: "2026-12-08T17:30:00Z",
    publicUuid: "11111111-1111-4111-8111-111111111103",
    metadata: {
      githubUrl: "https://github.com/christo-jr",
      highlights: [
        "10-question web dev MCQ quiz",
        "Instant green/red feedback & localStorage persistence",
      ],
      role: "Frontend Practice",
      period: "2026 — NOV",
      category: "Classwork / React State & Storage",
      badge: "CLASSWORK / REACT STATE & STORAGE",
      track: "React State & Persistence",
    },
    techStack: ["React", "JavaScript", "Vite", "CSS", "localStorage"],
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "ECE Undergraduate & Full-Stack Web Developer",
    organization: "Independent & Academic Builds · github.com/christo-jr",
    period: "2024 — PRESENT",
    code: "EXP-01",
    summary:
      "Building React + TypeScript interfaces, Express REST APIs, and PostgreSQL schemas alongside Java and Python coursework.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Java", "Python"],
    accent: "cyan",
    previewTag: "FULL-STACK SYSTEMS",
  },
  {
    id: "exp-2",
    role: "Frontend Developer — MediFlow Healthcare Portal",
    organization: "Collaborative Team Build · Frontend Architecture",
    period: "2026",
    code: "EXP-02",
    summary:
      "Built the React and Vite frontend (OverviewPage, PatientsPage, RegisterPage, AuthContext, and patient workflow views) integrated with a teammate's backend REST API.",
    stack: ["React", "JavaScript", "Vite", "REST API"],
    accent: "amber",
    previewTag: "FRONTEND ARCHITECTURE",
  },
  {
    id: "exp-3",
    role: "Routing & Visuals — OldSchool Multi-Page App",
    organization: "Classwork / React + TS Module",
    period: "2026",
    code: "EXP-03",
    summary:
      "Built a multi-route React + TypeScript layout (Home, Services, About, Contact) featuring Tailwind CSS and custom neon tunnel and wave visuals.",
    stack: ["React", "TypeScript", "Tailwind CSS", "React Router"],
    accent: "cyan",
    previewTag: "REACT + TS MODULE",
  },
  {
    id: "exp-4",
    role: "State & Storage — reactflash-user Quiz App",
    organization: "Classwork / React State & Storage",
    period: "2026",
    code: "EXP-04",
    summary:
      "Built a 10-question web development MCQ quiz with React, Vite, custom CSS (index.css), instant green/red feedback, and localStorage state persistence.",
    stack: ["React", "JavaScript", "Vite", "CSS", "localStorage"],
    accent: "neutral",
    previewTag: "REACT STATE & STORAGE",
  },
];
