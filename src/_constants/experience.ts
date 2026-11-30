import { Education, Job } from "../_models/ExperienceModel";

export const EXPERIENCE: Job[] = [
  {
    org: "PT Inti Utama Solusindo",
    orgNote: "Pharos Group",
    role: "Full-Stack Developer",
    period: "Dec 2025 — Present",
    current: true,
    stack: [
      "Django",
      "FastAPI",
      "Go (Gin)",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Leaflet",
    ],
    points: [
      "Helped build Canvasser, Exodus and Form POA, the company’s pharmaceutical sales platforms, across 7 services.",
      "Digitized the manual listing fee process end to end, from APIs to dashboards, with 3-level approval (NSM, ASD, SD), revision flow and bank account management.",
      "Built Form POA for sales counter planning: multi-level approval, bulk resubmission, Excel export and audit logging, with faster approval pages through lazy loading.",
      "Developed sales achievement and incentive calculations for individuals, areas and supervisors, plus product recommendation endpoints and automated Excel reports.",
      "Built geotagging outlet maps with Leaflet and OpenStreetMap: 20+ cascading filters, role-based scope and a visit evaluation mode.",
      "Cut API latency with Redis caching and scheduled cron jobs, and delivered the Stock Tracker feature.",
    ],
  },
  {
    org: "FTI Tarumanagara University",
    role: "Assistant Lecturer",
    period: "Feb 2025 — Present",
    current: true,
    stack: ["Python", "MATLAB", "Flutter", "Unity"],
    points: [
      "Taught ~330 students across 7 courses: Statistics, Calculus, Numerical Methods, Big Data, Computation, Mobile Programming and Data Mining. 317 of 330 passed (96.1%).",
      "Guided Data Mining students through regression, ANOVA, MANOVA, Mahalanobis outlier detection, bootstrap resampling, and K-Means / K-Medoids clustering.",
      "Graded assignments with written feedback and worked with lecturers on grade management and performance tracking.",
    ],
  },
  {
    org: "FTI Tarumanagara University",
    role: "Student Assistant · Application Developer",
    period: "Sep 2025 — Dec 2025",
    stack: [".NET 4.8", "Razor", "C#", "SQL"],
    points: [
      "Developed the OBE system SPA that automates CPMK scoring.",
      "Mapped and integrated 15+ database tables for outcome administration and course management.",
      "Built 8+ UI modules for CPMK–CPL mapping and 12+ API endpoints for real-time CRUD.",
    ],
  },
  {
    org: "Tarumanagara Foundation",
    role: "Programmer Intern",
    period: "Apr 2025 — Aug 2025",
    stack: ["Flutter", "Next.js", "React", "REST"],
    points: [
      "Independently architected UntarX: Flutter app, JSX admin panel and Next.js landing page, reaching 200+ active users in the first week.",
      "Designed and shipped Deals, Internship and Events modules with RESTful APIs.",
      "Owned 20+ screens from UI/UX through business logic, database integration and testing.",
    ],
  },
];

export const EDUCATION: Education = {
  school: "Tarumanagara University",
  degree: "Bachelor of Informatics Engineering",
  period: "Aug 2023 — Present",
  gpa: "3.99",
  gpaMax: "4.00",
};

export const LANGUAGES = ["Bahasa Indonesia", "English"];
