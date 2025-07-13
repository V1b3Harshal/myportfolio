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
      "I design and build responsive, user-friendly interfaces that look great on any device. Whether it’s a custom dashboard or a cross-platform mobile app, I bring your UI to life.",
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
export const projects = [
  {
    id: 1,
    name: "CONVIS AI",
    description:
      "An AI SaaS platform that helps businesses automate their sales and marketing.",
    image: "/assets/projects/convis.png",
    bgImage: "/assets/backgrounds/blanket.jpg",
    // fill these with your real URLs:
    githubLink: "https://github.com/V1b3Harshal/didactic-palm-tree",        // e.g. "https://github.com/your-org/convis-ai"
    liveLink: "https://convis.ai",          // e.g. "https://convis.ai"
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
    name: "EMPLOYEES MANAGEMENT SYSTEM",
    description: "A clean, user-friendly EMS interface.",
    image: "/assets/projects/ems.png",
    bgImage: "/assets/backgrounds/curtains.jpg",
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
    name: "EULARIAN BOTS",
    description:
      "A robotics company that designs and builds robots for various industries.",
    image: "/assets/projects/eb.png",
    bgImage: "/assets/backgrounds/map.jpg",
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
    name: "SAMPARK AI",
    description: "A landing-page design for a SaaS platform.",
    image: "/assets/projects/sampark.png",
    bgImage: "/assets/backgrounds/poster.jpg",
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
    name: "CONNECTAPI",
    description:
      "A SaaS platform to automate sales and marketing processes.",
    image: "/assets/projects/connectapi.png",
    bgImage: "/assets/backgrounds/table.jpg",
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
    name: "NUVETICA",
    description: "A landing-page design for a SaaS platform.",
    image: "/assets/projects/nuvetica.png",
    bgImage: "/assets/backgrounds/curtains.jpg",
    githubLink: "",
    liveLink: "",
    frameworks: [
      { id: 1, name: "Vite" },
      { id: 2, name: "React" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Shadcn UI" },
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
