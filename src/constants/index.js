//src\constants\index.js
export const servicesData = [
  {
    title: "Full-Stack Web Development",
    description:
      "I build fast, secure, and scalable web apps using modern tools like Next.js, TypeScript, and MongoDb. From clean backend APIs to polished frontends, I handle the full stack so your product is rock-solid from day one.",
    items: [
      {
        title: "Backend Development",
        description: "(Node.js, REST/GraphQL APIs, Auth Systems, Prisma)",
      },
      {
        title: "Frontend with React",
        description: "(Next.js, TypeScript, Tailwind CSS, Component Libraries)",
      },
      {
        title: "Database Architecture",
        description: "(PostgreSQL, MongoDB, Schema Design, Optimization)",
      },
    ],
  },
  {
    title: "DevOps & Cloud Setup",
    description:
      "Need automated deployments or scalable infrastructure? I set up CI/CD pipelines, containerize your apps, and deploy to AWS, Vercel, or DigitalOcean—with performance and security top of mind.",
    items: [
      {
        title: "CI/CD & Deployment",
        description: "(GitHub Actions, Docker, Vercel, Railway)",
      },
      {
        title: "Cloud Infrastructure",
        description: "(AWS EC2/S3, Serverless Functions, Databases)",
      },
      {
        title: "Performance Optimization",
        description: "(Caching, Lighthouse Scores, Bundle Analysis)",
      },
    ],
  },
  {
    title: "Security & Best Practices",
    description:
      "Security and maintainability aren't optional. I audit your code, fix vulnerabilities, and enforce best practices—so your app stays secure and easy to scale as you grow.",
    items: [
      {
        title: "Code Quality",
        description: "(Linting, Refactoring, Testing, Tech Debt Cleanup)",
      },
      {
        title: "App Security",
        description: "(XSS/SQLi Prevention, NextAuth, OAuth, HTTPS Setup)",
      },
      {
        title: "SEO & Accessibility",
        description: "(Core Web Vitals, Meta Tags, Schema.org, a11y)",
      },
    ],
  },
  {
    title: "Web & Mobile Interfaces",
    description:
      "I design and build responsive, user-friendly interfaces that look great on any device. Whether it's a custom dashboard or a cross-platform mobile app, I bring your UI to life.",
    items: [
      {
        title: "Next.js Frontends",
        description: "(Dynamic Routing, SSR, ISR, API Routes)",
      },
      {
        title: "React Native Apps",
        description: "(iOS & Android with a shared codebase)",
      },
      {
        title: "E-Commerce & SaaS",
        description: "(Stripe, Checkout Flows, Admin Panels)",
      },
    ],
  },
];

// ── Project Categories ──
export const projectCategories = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "frontend", label: "Frontends" },
  { id: "saas", label: "SaaS" },
  { id: "landing", label: "Landing Pages" },
];

// ── Projects Data ──
export const projects = [
  {
    id: 1,
    slug: "convis-ai",
    name: "CONVIS AI",
    tagline: "AI-powered sales automation platform",
    category: "saas",
    year: "2025",
    role: "Full-Stack Developer",
    description:
      "Convis AI is an end-to-end SaaS platform that leverages artificial intelligence to automate sales pipelines, lead scoring, and marketing campaigns. Built with a serverless architecture for maximum scalability, the platform processes thousands of leads in real-time and delivers actionable insights through a beautifully crafted dashboard.",
    highlights: [
      "AI-driven lead scoring pipeline with 92% accuracy",
      "Stripe-integrated subscription billing with tiered plans",
      "Real-time analytics dashboard with interactive charts",
      "Automated email sequences with A/B testing",
      "95+ Lighthouse performance score",
    ],
    heroImage: "/assets/projects/convis.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/didactic-palm-tree",
    liveLink: "https://convis.ai",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "next-auth" },
      { id: 5, name: "Tailwind CSS" },
    ],
  },
  {
    id: 2,
    slug: "ems",
    name: "EMPLOYEES MANAGEMENT SYSTEM",
    tagline: "Full-stack workforce management with mobile app",
    category: "fullstack",
    year: "2024",
    role: "Full-Stack Developer",
    description:
      "A comprehensive employee management system featuring a web dashboard and cross-platform mobile app. Managers can track attendance, manage schedules, assign tasks, and generate reports. The system features role-based access control, real-time notifications, and a clean, intuitive interface that makes workforce management effortless.",
    highlights: [
      "Cross-platform React Native mobile app for iOS & Android",
      "Role-based access control with granular permissions",
      "Real-time attendance tracking with GPS verification",
      "Automated report generation with PDF export",
      "Responsive admin dashboard with dark mode",
    ],
    heroImage: "/assets/projects/ems.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/EMS",
    liveLink: "https://ems-jpxg4ojv4-hacker-zombies-projects.vercel.app/",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js 14" },
      { id: 3, name: "React Native" },
      { id: 4, name: "Expo" },
      { id: 5, name: "Tailwind CSS" },
      { id: 6, name: "Shadcn UI" },
      { id: 7, name: "MongoDB" },
    ],
  },
  {
    id: 3,
    slug: "eularian-bots",
    name: "EULARIAN BOTS",
    tagline: "3D-immersive robotics company showcase",
    category: "frontend",
    year: "2024",
    role: "Frontend Developer",
    description:
      "A visually stunning website for a robotics company featuring interactive 3D models powered by Spline. The site showcases the company's product lineup with immersive scroll-driven animations, parallax effects, and a futuristic design language that reflects the cutting-edge nature of their robotics solutions.",
    highlights: [
      "Interactive 3D product models with Spline integration",
      "Scroll-driven parallax animations with GSAP",
      "Futuristic UI design with glassmorphism elements",
      "Mobile-optimized 3D fallbacks for performance",
      "Custom cursor interactions and micro-animations",
    ],
    heroImage: "/assets/projects/eb.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/EularianBots",
    liveLink: "https://eb-olive.vercel.app/",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "next-auth" },
      { id: 5, name: "Tailwind CSS" },
      { id: 6, name: "Spline 3D" },
    ],
  },
  {
    id: 4,
    slug: "sampark-ai",
    name: "SAMPARK AI",
    tagline: "Conversion-optimized SaaS landing page",
    category: "landing",
    year: "2024",
    role: "Frontend Developer",
    description:
      "A high-conversion landing page designed for a SaaS communication platform. Features smooth scroll animations, an interactive 3D hero section, strategically placed CTAs, and social proof sections. The design follows modern landing page best practices to maximize visitor-to-lead conversion rates.",
    highlights: [
      "3D interactive hero section with Spline",
      "Conversion-optimized CTA placement strategy",
      "Smooth scroll-triggered reveal animations",
      "Testimonials carousel with auto-rotation",
      "Mobile-first responsive design approach",
    ],
    heroImage: "/assets/projects/sampark.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/SAS-LANDING-",
    liveLink: "https://sas-landing.vercel.app/",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Spline 3D" },
    ],
  },
  {
    id: 5,
    slug: "connectapi",
    name: "CONNECTAPI",
    tagline: "WhatsApp API automation SaaS platform",
    category: "saas",
    year: "2024",
    role: "Full-Stack Developer",
    description:
      "A SaaS platform enabling businesses to automate their WhatsApp communication with customers. Features include bulk messaging, template management, analytics dashboards, and webhook integrations. The platform handles high-throughput message delivery with queue management and retry logic.",
    highlights: [
      "WhatsApp Business API integration with webhook handlers",
      "Bulk messaging engine with queue management",
      "Real-time delivery analytics and reporting",
      "Template builder with variable injection",
      "Multi-tenant architecture with team collaboration",
    ],
    heroImage: "/assets/projects/connectapi.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/WHATAPI-SAS",
    liveLink: "https://whatapi-sas.vercel.app/",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "next-auth" },
      { id: 5, name: "Tailwind CSS" },
      { id: 6, name: "Spline 3D" },
    ],
  },
  {
    id: 6,
    slug: "nuvetica",
    name: "NUVETICA",
    tagline: "Modern SaaS product landing page",
    category: "landing",
    year: "2024",
    role: "Frontend Developer",
    description:
      "A sleek, modern landing page for a SaaS product featuring bold typography, gradient accents, and fluid animations. Designed to communicate the product's value proposition clearly with an emphasis on visual hierarchy and user engagement. The component-driven architecture makes it easy to customize and extend.",
    highlights: [
      "Bold typographic hierarchy with custom fonts",
      "Gradient mesh backgrounds and glassmorphism cards",
      "Component-driven Shadcn UI architecture",
      "Optimized for Core Web Vitals (LCP < 1.5s)",
      "Accessible design with WCAG AA compliance",
    ],
    heroImage: "/assets/projects/nuvetica.png",
    gallery: [],
    githubLink: "",
    liveLink: "",
    frameworks: [
      { id: 1, name: "Vite" },
      { id: 2, name: "React" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Shadcn UI" },
    ],
  },
  {
    id: 7,
    slug: "hprime",
    name: "HPRIME",
    tagline: "Full-stack streaming platform with mobile app",
    category: "fullstack",
    year: "2025",
    role: "Founder & Lead Developer",
    description:
      "A full-featured streaming platform built from scratch, featuring a Next.js web app and React Native mobile app. Includes user authentication, content management, video playback with adaptive streaming, watchlists, and a custom recommendation engine. The platform handles thousands of concurrent users with a robust backend architecture.",
    highlights: [
      "Custom video player with adaptive bitrate streaming",
      "React Native mobile app with offline capabilities",
      "Real-time user session management and analytics",
      "Content management system with admin dashboard",
      "Supabase-powered backend with edge functions",
    ],
    heroImage: "/assets/projects/convis.png",
    gallery: [],
    githubLink: "",
    liveLink: "",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "React Native" },
      { id: 3, name: "Supabase" },
      { id: 4, name: "TypeScript" },
      { id: 5, name: "Tailwind CSS" },
      { id: 6, name: "Node.js" },
    ],
  },
  {
    id: 8,
    slug: "luxe-stay",
    name: "LUXE STAY",
    tagline: "Premium hotel booking frontend experience",
    category: "frontend",
    year: "2025",
    role: "Frontend Developer",
    description:
      "A premium hotel booking interface with an emphasis on luxury aesthetics and smooth user experience. Features include room browsing with filters, interactive gallery viewers, booking flow with date selection, and a responsive design that feels native on every device. The UI draws inspiration from high-end hospitality brands.",
    highlights: [
      "Immersive room gallery with lightbox viewer",
      "Date range picker with availability overlay",
      "Smooth page transitions with shared layout animations",
      "Premium dark-mode design with gold accents",
      "Mobile-first booking flow optimized for conversion",
    ],
    heroImage: "/assets/projects/sampark.png",
    gallery: [],
    githubLink: "",
    liveLink: "",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "Tailwind CSS" },
      { id: 4, name: "Framer Motion" },
      { id: 5, name: "Supabase" },
    ],
  },
];

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/meta.v1234?igsh=OW56M2U1NnlzeGkw" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/harshal-%EA%97%87-5a310a327"
  },
  { name: "GitHub", href: "https://github.com/V1b3Harshal" },
];