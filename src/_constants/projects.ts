import untarxView from "../assets/untarx_view.jpg";
import obeView from "../assets/obe_view.jpg";
import cartifyView from "../assets/cartify_view.jpg";
import revifeView from "../assets/revife_view.jpg";
import giftView from "../assets/gift_view.jpg";
import gloryView from "../assets/glory_view.jpg";
import { Project } from "../_models/ProjectModel";

export const PROJECTS: Project[] = [
  {
    title: "CRM",
    kind: "Sales CRM",
    context: "Pharos Group",
    description:
      "The pharmaceutical sales CRM used by field reps, supervisors and managers. I work across its frontend and backend:",
    responsibilities: [
      "Listing fee: moved a manual process online, with multi-level approval, revisions, bank accounts and a dashboard",
      "Outlet maps across two systems, with role-based access, cascading filters, visit evaluation and fast rendering",
      "Sales planning forms with approvals, bulk resubmission and Excel export",
      "Sales achievement, incentives, product recommendations and loss sales analysis",
      "Stock tracker, stakeholder surveys, and automated PDF and Excel reports",
      "Bulk tools for creating outlets and updating their locations",
      "Error monitoring with Sentry and ID card OCR",
      "Query tuning, connection pool fixes, migrations, Redis caching and scheduled jobs",
      "Mobile-friendly approval screens",
    ],
    stack: [
      "Go",
      "Django",
      "FastAPI",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Leaflet",
      "Sentry",
    ],
    internal: true,
  },
  {
    title: "UntarX",
    kind: "Mobile ecosystem",
    context: "Tarumanagara Foundation",
    description:
      "A Flutter app, JSX admin panel and Next.js landing page, built solo. Deals, Internship and Events modules run on REST APIs across 20+ screens.",
    stack: ["Flutter", "Next.js", "React", "Node.js", "PM2"],
    image: untarxView,
    link: "https://untarx.com",
    linkText: "Visit untarx.com",
    metric: "200+ active users in the first week",
  },
  {
    title: "OBE System",
    kind: "Academic platform",
    context: "FTI Tarumanagara",
    description:
      "Single Page Application that automates CPMK scoring for Outcome-Based Education. 15+ integrated tables, 8+ UI modules for CPMK–CPL mapping, 12+ .NET endpoints.",
    stack: [".NET 4.8", "Razor", "MudBlazor", "C#", "SQL"],
    image: obeView,
    link: "https://drive.google.com/file/d/1-WEjN7b7L-i-KvZqT_sj4oUNxz1hUEW-/view?usp=drive_link",
    linkText: "Letter of assignment",
    metric: "15+ tables, 12+ API endpoints",
  },
  {
    title: "Cartify",
    kind: "Mobile commerce",
    description:
      "Mobile e-commerce app with product browsing, cart and checkout, backed by Firebase.",
    stack: ["Flutter", "Firebase", "Dart"],
    image: cartifyView,
    link: "https://github.com/k351/E-Commerce-Cartify",
    linkText: "Source on GitHub",
  },
  {
    title: "Revife",
    kind: "Fashion e-commerce",
    description:
      "Fashion storefront with user authentication and a MongoDB backend, built responsive from the start.",
    stack: ["React", "MongoDB", "Node.js"],
    image: revifeView,
    link: "https://github.com/k351/Revife-E-commerce",
    linkText: "Source on GitHub",
  },
  {
    title: "Gift Shop",
    kind: "Retail storefront",
    description:
      "Gift store with product discovery, cart, checkout and order tracking.",
    stack: ["React", "Node.js", "Stripe", "MongoDB"],
    image: giftView,
    link: "https://github.com/k351/E-commerce-Laravel",
    linkText: "Source on GitHub",
  },
  {
    title: "Glory Motor",
    kind: "Inventory management",
    description:
      "Inventory tracking with low-stock alerts, supplier management, role-based access, audit trails and exportable reports.",
    stack: [".NET", "C#", "SQL", "React"],
    image: gloryView,
    link: "https://github.com/k351/Glory-Motor-Management-System",
    linkText: "Source on GitHub",
  },
];
