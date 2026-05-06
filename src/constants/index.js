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
    slug: "hprime",
    name: "HPRIME",
    tagline: "The Future of Cross-Platform Streaming 🎬",
    category: "fullstack",
    year: "2026",
    status: "Deployed",
    role: "Founder & Lead Architect",
    description:
      "Hprime is a premium streaming ecosystem built to deliver a high-end cinematic experience on every screen. From a polished, glassmorphism-inspired web app to a powerful native mobile experience, Hprime is engineered for speed and stunning design. It isn't just an app—it's a masterclass in modern full-stack development and high-end UX design.",
    challenges: [
      {
        title: "Cross-Platform Consistency",
        description: "Ensuring a unified 'Dynamic Island' interaction model and fluid morphing surfaces across both Next.js web and Expo-powered mobile environments.",
      },
      {
        title: "Ultra-Low Latency Delivery",
        description: "Architecting custom Cloudflare Edge Workers to ensure smooth, uninterrupted content delivery globally with intelligent session syncing.",
      },
      {
        title: "Premium Aesthetic Logic",
        description: "Implementing a highly sophisticated dark-mode system with complex glassmorphic components that maintain performance on lower-end mobile devices.",
      },
    ],
    highlights: [
      "Next-Gen UI with 'Dynamic Island' and morphing surfaces",
      "Stealth Streaming powered by custom Edge Workers",
      "Real-time session syncing across Web & Mobile (Expo)",
      "Intelligent AI-driven search and recommendation engine",
      "Powerful Administrative Command Center for total control",
    ],
    heroImage: "/assets/projects/hprime/hero.png",
    gallery: [
      "/assets/projects/hprime/gallery-1.png",
    ],
    githubLink: "https://github.com/V1b3Harshal",
    liveLink: "https://hprime.xyz",
    frameworks: [
      { id: 1, name: "Next.js 16" },
      { id: 2, name: "React 19" },
      { id: 3, name: "Expo / React Native" },
      { id: 4, name: "Supabase" },
      { id: 5, name: "Fastify 5" },
      { id: 6, name: "Cloudflare Workers" },
      { id: 7, name: "Framer Motion" },
      { id: 8, name: "Tailwind CSS 4" },
    ],
  },
  {
    id: 2,
    slug: "ems",
    name: "HPRIME EMS",
    tagline: "A Next.js Employee Management System",
    category: "fullstack",
    year: "2025",
    status: "Deployed",
    role: "Full-Stack Architect",
    description:
      "HPrime EMS is a high-performance, enterprise-grade Employee Management System designed to bridge the gap between administrative complexity and seamless user experience. Built with a 'Security-First' philosophy, it transforms traditional HR operations into a fluid, data-driven digital ecosystem.",
    adminCredentials: { id: "99999", password: "99999", role: "Admin Access" },
    challenges: [
      {
        title: "Geospatial Precision",
        description: "Implementing precision-geofenced attendance tracking using Mapbox API and real-time geospatial validation to ensure location integrity for every punch-in.",
      },
      {
        title: "Enterprise Security",
        description: "Architecting a robust authentication layer with NextAuth.js, featuring Role-Based Access Control (RBAC) and high-fidelity session management for sensitive personnel data.",
      },
      {
        title: "Real-time Intelligence",
        description: "Integrating WebSockets via Socket.io to provide instant system notifications and live attendance tracking, ensuring administrators have a real-time pulse on their workforce.",
      },
    ],
    highlights: [
      "React Multi-Step Forms with complex validation logic",
      "Universal Design System with Radix UI & custom theming",
      "Precision Attendance Matrix with real-time geospatial validation",
      "Full CRUD operations for granular user data & document management",
      "Highly adaptable, industry-agnostic architecture for diverse business needs",
      "Secure Digital Dossier & Artifact Vault for encrypted document storage",
      "Interactive Global Command Palette (Ctrl+K) for instant navigation",
      "Bento Grid Layout with glassmorphic UI/UX philosophy",
    ],
    heroImage: "/assets/projects/ems/hero.png",
    gallery: [
      "/assets/projects/ems/attendance-control.png",
      "/assets/projects/ems/attendance-history.png",
    ],
    githubLink: "https://github.com/V1b3Harshal",
    liveLink: "https://ems-three-pi.vercel.app/",
    frameworks: [
      { id: 1, name: "Next.js 15" },
      { id: 2, name: "PostgreSQL" },
      { id: 3, name: "Prisma ORM" },
      { id: 4, name: "Socket.io" },
      { id: 5, name: "NextAuth.js" },
      { id: 6, name: "Mapbox API" },
      { id: 7, name: "Tailwind CSS" },
      { id: 8, name: "Framer Motion" },
    ],
  },
  {
    id: 3,
    slug: "convis-ai",
    name: "CONVIS AI",
    tagline: "Intelligent AI Voice Receptionists for Modern Businesses",
    category: "saas",
    year: "2025",
    status: "Deployed",
    role: "Frontend Design & Development",
    description:
      "I was responsible for the high-fidelity frontend implementation and innovative design of the Convis AI landing page. The project focuses on showcasing an automated AI receptionist capable of human-like voice conversations. The design language utilizes a sophisticated Neumorphic approach—featuring a clean, light-colored UI with precise shadows and thin, elegant typography to convey a sense of intelligence and modernism.",
    challenges: [
      {
        title: "Neumorphic UI Precision",
        description: "Crafting a consistent Neumorphic design system using complex box-shadows and subtle color gradients to create a 'soft' but interactive interface that remains accessible and performant.",
      },
      {
        title: "Interactive SVG Animations",
        description: "Developing custom animated SVGs for the features section to visualize complex concepts like real-time analytics and calendar synchronization without the overhead of heavy video assets.",
      },
      {
        title: "Framer Motion Orchestration",
        description: "Implementing fluid, state-driven entrance and hover animations solely using Framer Motion to ensure a lightweight and cohesive user experience throughout the page.",
      },
    ],
    highlights: [
      "Human-like AI Voice Agent interaction experience",
      "Real-time Analytics Dashboard visualization",
      "Multi-calendar support (Google & Microsoft Integration)",
      "CRM integration showcase for seamless lead management",
      "Multi-lingual support for 20+ global languages",
      "Innovative Hero design with custom Neumorphic components",
    ],
    heroImage: "/assets/projects/convis/convis-2.png",
    gallery: [
      "/assets/projects/convis/convis-1.png",
      "/assets/projects/convis/convis-3.png",
      "/assets/projects/convis/convis-4.png",
      "/assets/projects/convis/convis-5.png",
    ],
    githubLink: "https://github.com/V1b3Harshal",
    liveLink: "https://didactic-palm-tree-orpin.vercel.app/",
    frameworks: [
      { id: 1, name: "Next.js 15" },
      { id: 2, name: "React 19" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Framer Motion" },
      { id: 5, name: "Tailwind CSS" },
      { id: 6, name: "Animated SVGs" },
    ],
  },
  {
    id: 4,
    slug: "eularian-bots",
    name: "EULARIAN BOTS",
    tagline: "Immersive 3D Landing Page for Next-Gen Robotics",
    category: "frontend",
    year: "2024",
    status: "Deployed",
    role: "Frontend Developer",
    description:
      "I designed and developed a high-impact frontend landing page for Eularian Bots, an innovative AI and robotics company. The core of the experience is an interactive Spline 3D mockup integrated directly into the hero section, providing an immediate sense of the company's advanced technological capabilities. Built with Next.js, the site combines cutting-edge 3D visuals with a high-performance web architecture.",
    challenges: [
      {
        title: "Spline 3D Integration",
        description: "Seamlessly embedding complex Spline 3D scenes into a Next.js environment while maintaining fast initial load times and smooth interactions.",
      },
      {
        title: "Futuristic Visual Identity",
        description: "Translating the complex concepts of AI and robotics into a clean, futuristic UI that balances 3D elements with clear, high-contrast typography.",
      },
    ],
    highlights: [
      "Interactive Spline 3D Mockup in the Hero section",
      "Next.js powered high-performance architecture",
      "Futuristic UI design tailored for an AI & Robotics brand",
      "Scroll-driven animations for product storytelling",
      "Optimized 3D asset delivery for web performance",
    ],
    heroImage: "/assets/projects/eb.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal",
    liveLink: "https://eb-olive.vercel.app/",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Spline 3D" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Framer Motion" },
    ],
  },
  {
    id: 5,
    slug: "sampark-ai",
    name: "SAMPARK AI",
    tagline: "Conversion-optimized SaaS landing page",
    category: "landing",
    year: "2024",
    status: "Landing Site Prototype",
    role: "Frontend Developer",
    description:
      "A high-conversion landing page designed for a SaaS communication platform. Features smooth scroll animations, an interactive 3D hero section, strategically placed CTAs, and social proof sections.",
    highlights: [
      "3D interactive hero section with Spline",
      "Conversion-optimized CTA placement strategy",
      "Smooth scroll-triggered reveal animations",
      "Mobile-first responsive design approach",
    ],
    heroImage: "/assets/projects/sampark.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal",
    liveLink: "",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "Tailwind CSS" },
    ],
  },
  {
    id: 6,
    slug: "connectapi",
    name: "CONNECTAPI",
    tagline: "WhatsApp API automation SaaS platform",
    category: "saas",
    year: "2024",
    status: "Landing Site Prototype",
    role: "Full-Stack Developer",
    description:
      "A SaaS platform enabling businesses to automate their WhatsApp communication with customers. Features include bulk messaging, template management, and analytics dashboards.",
    highlights: [
      "WhatsApp Business API integration",
      "Bulk messaging engine",
      "Real-time delivery analytics",
    ],
    heroImage: "/assets/projects/connectapi.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal",
    liveLink: "",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "Tailwind CSS" },
    ],
  },
  {
    id: 7,
    slug: "nuvetica",
    name: "NUVETICA",
    tagline: "Modern SaaS product landing page",
    category: "landing",
    year: "2024",
    status: "Landing Site Prototype",
    role: "Frontend Developer",
    description:
      "A sleek, modern landing page for a SaaS product featuring bold typography, gradient accents, and fluid animations. Designed to communicate the product's value proposition clearly.",
    highlights: [
      "Bold typographic hierarchy",
      "Gradient mesh backgrounds",
      "Component-driven architecture",
    ],
    heroImage: "/assets/projects/nuvetica.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal",
    liveLink: "",
    frameworks: [
      { id: 1, name: "Vite" },
      { id: 2, name: "React" },
      { id: 3, name: "Shadcn UI" },
    ],
  },
];

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/meta.v1234?igsh=OW56M2U1NnlzeGkw" },
  { name: "GitHub", href: "https://github.com/V1b3Harshal" },
];