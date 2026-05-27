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
  { id: "nextjs", label: "Next.js" },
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
    iframeBlocked: true,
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
    slug: "aksign-ppc",
    name: "AK SIGN PPC",
    tagline: "Bespoke Custom Signage & Multi-Channel Marketing Engine for Chicago Elite 🪧",
    category: "saas",
    year: "2026",
    status: "Deployed",
    role: "Full-Stack Design & Developer",
    description:
      "Commissioned by an elite commercial sign manufacturer in Chicago seeking to modernize client acquisition and product visualization. We engineered a high-performance web platform handling dynamic signage customization previews, highly granular interactive design filters, and automated multi-channel lead routing (via Resend & Telegram API fallbacks). Designed to deliver a premium, brand-authentic experience that immediately drives high-ticket commercial inquiries.",
    challenges: [
      {
        title: "Dynamic Customization & Rendering",
        description: "Crafting high-fidelity, interactive vector preview components for custom signage options (channel letters, illumination, wraps) without incurring performance overhead.",
      },
      {
        title: "High-Performance Lead Processing",
        description: "Architecting custom automated lead dispatch systems that route customer entries through direct SMTP (Resend) and instant Telegram notification alerts, with per-channel fallback logging.",
      },
    ],
    highlights: [
      "Interactive real-time sign customization preview modules",
      "Multi-channel automated lead dispatch and delivery logs",
      "Fluid geometric animations utilizing Framer Motion",
      "Optimized asset pipeline with instant responsive filtering",
    ],
    heroImage: "/assets/projects/aksign-ppc.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/aksign-ppc",
    liveLink: "https://aksign-ppc.pages.dev",
    frameworks: [
      { id: 1, name: "Next.js 16" },
      { id: 2, name: "React 19" },
      { id: 3, name: "Framer Motion" },
      { id: 4, name: "Tailwind CSS 4" },
      { id: 5, name: "Resend" },
      { id: 6, name: "Zod" },
      { id: 7, name: "Radix Primitives" },
    ],
  },
  {
    id: 3,
    slug: "goat-movers",
    name: "GOAT MOVERS",
    tagline: "Interactive Premium Moving Platform & High-Conversion Booking Flow 🚚",
    category: "landing",
    year: "2026",
    status: "Deployed",
    role: "Frontend Architect & Designer",
    description:
      "Developed for a premium high-end moving and logistics agency looking to simplify quoting and increase online bookings. We built a high-performance digital ecosystem featuring a bespoke, multi-step interactive volume and distance cost-calculator that provides instant dynamic client estimates. Combined with buttery-smooth entrance choreography and precise geometric layouts, the platform transformed their client intake pipeline into an elegant, friction-free booking journey.",
    challenges: [
      {
        title: "Complex Quote Calculations",
        description: "Designing a multi-step dynamic cost estimator that calculates volume, distance, and specialized moving options seamlessly on the client side.",
      },
      {
        title: "Motion Performance",
        description: "Implementing high-frame-rate scroll-triggered transitions and animations across varying mobile and desktop viewports.",
      },
    ],
    highlights: [
      "Dynamic real-time moving cost-estimation quote flow",
      "Next.js high-performance static rendering and asset optimization",
      "Buttery-smooth hover and entry transitions with Tailwind CSS 4",
      "Highly engaging modern logistics UI with custom vector graphics",
    ],
    heroImage: "/assets/projects/goat-movers.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/goat-movers",
    liveLink: "https://goat-movers.pages.dev",
    frameworks: [
      { id: 1, name: "Next.js 16" },
      { id: 2, name: "React 19" },
      { id: 3, name: "Three.js" },
      { id: 4, name: "Tailwind CSS 4" },
      { id: 5, name: "Framer Motion" },
    ],
  },
  {
    id: 4,
    slug: "salam-travels",
    name: "SALAM TRAVELS",
    tagline: "Cinematic Horizontal Showcase & Multi-Lingual Luxury Booking Portal ✈️",
    category: "landing",
    year: "2026",
    status: "Deployed",
    role: "Creative Frontend Developer",
    description:
      "Commissioned by a boutique luxury travel agency to appeal to international travelers across diverse linguistic demographics. We designed and developed an immersive, bilingual destination discovery portal featuring cinematic horizontal scrolling panels, fluid GSAP card choreography, and smooth language-switching capabilities. Engineered for zero-lag high-resolution media loading to captivate luxury travelers and maximize international reservation inquiries.",
    challenges: [
      {
        title: "Cinematic Scroll Choreography",
        description: "Using GSAP ScrollTrigger to coordinate smooth horizontal destination card movements synchronized with fade-in typographic details.",
      },
      {
        title: "Zero-Lag Image Loading",
        description: "Delivering high-resolution travel destination imagery cleanly across diverse network speeds by implementing lazy-loading and WebP optimization.",
      },
    ],
    highlights: [
      "Stunning horizontal-scroll destination showcase panels",
      "Liquid card transitions and high-performance GSAP choreography",
      "Conversion-optimized reservation booking overlays",
      "Adaptive fluid layout scaling across all modern devices",
    ],
    heroImage: "/assets/projects/salam-travels.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/salam-travels-ci",
    liveLink: "https://salam-travels-ci.pages.dev",
    frameworks: [
      { id: 1, name: "Vite" },
      { id: 2, name: "React 19" },
      { id: 3, name: "GSAP" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Lucide React" },
    ],
  },
  {
    id: 5,
    slug: "zentry",
    name: "ZENTRY",
    tagline: "Ultra-Premium Cinematic Web Experience & Gaming Universe Showcase 🎮",
    category: "frontend",
    year: "2025",
    status: "Deployed",
    role: "Interactive Frontend Engineer",
    description:
      "Built for a next-gen web3 gaming brand requiring a jaw-dropping interactive visual experience to present their digital universe. We implemented cutting-edge frontend graphics choreography, featuring highly custom video transition morphing within dynamic clip-paths, layered GSAP ScrollTrigger timelines, and audio-reactive cursor-tracking trails. Delivers an elite, award-winning level of brand immersion that commands immediate user engagement.",
    challenges: [
      {
        title: "Dynamic Video Masking",
        description: "Implementing seamless video transitions within customized geometric clip-paths that morph dynamically on click and drag events.",
      },
      {
        title: "High-Performance GSAP Timelines",
        description: "Syncing multiple complex GSAP scroll-triggered timelines without causing frame drops on low-end hardware.",
      },
    ],
    highlights: [
      "Fluid cinematic video transition mechanics",
      "Advanced geometric clip-path animations",
      "Custom audio-reactive elements and cursor trails",
      "Modern GSAP-driven responsive scroll experiences",
    ],
    heroImage: "/assets/projects/zentry.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/zentry",
    liveLink: "https://zentry-byv.pages.dev",
    frameworks: [
      { id: 1, name: "Vite" },
      { id: 2, name: "React 19" },
      { id: 3, name: "GSAP 3" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Lucide React" },
    ],
  },
  {
    id: 6,
    slug: "pawpulse",
    name: "PawPulse",
    tagline: "Bespoke Dark-Glassmorphic Pet SaaS & Interactive Scheduling System 🐾",
    category: "saas",
    year: "2025",
    status: "Deployed",
    role: "Lead Full-Stack Developer",
    description:
      "Commissioned by an innovative pet care startup seeking a premium, high-fidelity dark-glassmorphic client SaaS application. We developed a comprehensive platform coordinating real-time scheduling, vaccine tracking step roadmaps, household sharing modules, and memory loggers. Built with high-performance canvas constellation particle systems, fluid swipe carousels, and transparent interactive plan tier metrics to provide pet owners with absolute peace of mind.",
    challenges: [
      {
        title: "Silky-Smooth Background Compositions",
        description: "Optimizing a full-viewport HTML Canvas animation to run at a consistent 60fps on mobile by offloading graphic layer calculations to GPU acceleration using hardware will-change layers.",
      },
      {
        title: "Interactive Scheduling & Reminders",
        description: "Building modular schedules and vaccine calendars with clean TypeScript structures, ensuring secure front-to-back vaccine tracker triggers without UI latency.",
      },
    ],
    highlights: [
      "Mouse-Chasing Interactive Constellation Canvas",
      "Touch & Drag Responsive Multi-Feature Slide Carousel",
      "Granular Vaccination Journey Tracker with Step Roadmaps",
      "Transparent Plan Subscriptions with Automatic Discount Calculations",
      "Comprehensive Client-Side Vaccination & Vaccine Logger Database",
    ],
    heroImage: "/assets/projects/pawpulse.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/pawpulse",
    liveLink: "https://pawpulse.pages.dev",
    frameworks: [
      { id: 1, name: "React 19" },
      { id: 2, name: "Vite 8" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Tailwind CSS v4" },
      { id: 5, name: "Framer Motion v12" },
      { id: 6, name: "GSAP v3" },
      { id: 7, name: "Canvas 2D" },
    ],
  },
  {
    id: 7,
    slug: "victorylap",
    name: "Victory Lap Barber Shop",
    tagline: "Street-Culture Trap Mimetics Portal for Victory Lap Barber Shop 💈",
    category: "landing",
    year: "2025",
    status: "Deployed",
    role: "Creative Front-End Architect",
    description:
      "Created for a trend-setting street-culture barber shop in Bra, Italy, targeting a youthful, international client base. We designed and built a bilingual web landing page pairing raw streetwear camo aesthetics and bordeaux accents with active real-time status scripts. The page automatically checks local shop hours to display whether the shop is open or closed, ensuring a seamless booking experience for local and visiting clients alike.",
    challenges: [
      {
        title: "Dynamic Hour & Status Computations",
        description: "Designing a native real-time javascript scheduler logic to compute if the shop is currently open/closed, updating status indicators live based on local shop hours.",
      },
      {
        title: "Aesthetic Consistency across Grids",
        description: "Delivering a premium grid menu layout that formats typography beautifully across complex styling breakpoints without depending on heavy visual images.",
      },
    ],
    highlights: [
      "High-impact Camo / Bordeaux Dark-Street Aesthetic",
      "Live Status Opening/Closing Hours Checker",
      "Structural Service Grids for Cuts, Shaves, & Packages",
      "Polished Scroll-Revelations and Active Contact Channels",
    ],
    heroImage: "/assets/projects/victorylap.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/victorylap-landing-page",
    liveLink: "https://victorylap-landing-page.pages.dev",
    frameworks: [
      { id: 1, name: "HTML5" },
      { id: 2, name: "CSS3" },
      { id: 3, name: "Vanilla ES6 JS" },
      { id: 4, name: "PWA Assets" },
      { id: 5, name: "Cloudflare Pages Setup" },
    ],
  },
  {
    id: 8,
    slug: "ridgewell",
    name: "Ridgewell Hardscaping",
    tagline: "Next.js Editorial Showcase & Booking Intake for Premium Masonry 🧱",
    category: "nextjs",
    year: "2025",
    status: "Deployed",
    role: "Front-End Developer",
    description:
      "Developed for a premium stone masonry and hardscaping firm wanting to elevate their digital brand to match their high-end craft. We built an editorial-style Next.js portfolio website featuring custom-choreographed gesture entrance animations, fluid bento masonry grids to filter historical projects, and a secure client intake interface. This system converts high-value prospective clients by telling a compelling visual story of their master stonework.",
    challenges: [
      {
        title: "Static Routing & Dynamic Portfolios",
        description: "Configuring Next.js App Router for Static HTML exports with customized asset paths to ensure high performance on Cloudflare Pages.",
      },
      {
        title: "Fluid Gesture Reveals",
        description: "Crafting fluid entrance scroll reveals using modern Motion gesture libraries that feel natural and premium on mobile viewports.",
      },
    ],
    highlights: [
      "Next.js 16 Editorial Portfolio & App Router",
      "Next-Gen Masonry Projects Grid Layout",
      "Buttery-Smooth Motion Scroll Reveal Interactions",
      "Fully Responsive Booking Consultation Form",
    ],
    heroImage: "/assets/projects/ridgewell.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/ridgewell-hardscaping-landing-page",
    liveLink: "https://ridgewell.pages.dev",
    frameworks: [
      { id: 1, name: "Next.js 16" },
      { id: 2, name: "React" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Tailwind CSS v4" },
      { id: 5, name: "Motion v12" },
    ],
  },
  {
    id: 9,
    slug: "prestofatto",
    name: "Prestofatto",
    tagline: "Bespoke Editorial E-Commerce Showcase for Premium Streetwear 👟",
    category: "landing",
    year: "2025",
    status: "Deployed",
    role: "Lead UI Designer & Developer",
    description:
      "Created for Prestofatto, an up-and-coming high-end streetwear label, to present their maiden collection proposal to major distributors and premium buyers. We engineered a sleek, editorial-style marketing landing page featuring infinite typographic marquee tickers, dynamic collection filter tabs, interactive digital lookbooks, and clean pricing matrices, resulting in a highly polished B2B showcase that commands retail authority.",
    challenges: [
      {
        title: "Active Content Tab States",
        description: "Creating custom JavaScript-driven active tab systems to filter streetwear collections smoothly without page refreshes.",
      },
      {
        title: "Optimized Typography Marquees",
        description: "Developing infinite typographic marquee tickers that maintain 60fps scrolling without rendering layout shifts or horizontal scroll leaks.",
      },
    ],
    highlights: [
      "Editorial Typography Tickers and Marquees",
      "Dynamic Streetwear Collection Filters",
      "Modern Glassmorphic Product Cards",
      "PWA-Ready Icons and Configured Offline Cache",
    ],
    heroImage: "/assets/projects/prestofatto.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/prestofatto-landing-page",
    liveLink: "https://prestofatto.pages.dev",
    frameworks: [
      { id: 1, name: "HTML5" },
      { id: 2, name: "CSS3" },
      { id: 3, name: "Vanilla ES6 JS" },
      { id: 4, name: "PWA Assets" },
      { id: 5, name: "Cloudflare Pages Setup" },
    ],
  },
  {
    id: 10,
    slug: "pizzeria38",
    name: "Pizzeria 38",
    tagline: "High-Contrast Luxury Dark Editorial Menu & Open Status Checker 🍕",
    category: "landing",
    year: "2025",
    status: "Deployed",
    role: "Front-End Developer & Designer",
    description:
      "Commissioned by an artisanal, high-end Italian pizzeria to create a dark-themed luxury editorial digital menu. We engineered a high-contrast web experience featuring timezone-aware restaurant operational scripts, bespoke menu typography structures, and rapid mobile navigation. Allows local and international guests to seamlessly browse specialized ingredients, check hours, and secure table reservations.",
    challenges: [
      {
        title: "Dynamic Hour Checkers",
        description: "Implementing a timezone-aware restaurant hours calculator to check shop schedules live and alert users instantly.",
      },
      {
        title: "Contrast & Readability",
        description: "Orchestrating high-contrast text layering over dark backgrounds to ensure WCAG accessibility rules are fully obeyed.",
      },
    ],
    highlights: [
      "High-Contrast Luxury Dark Editorial Design",
      "Timezone-Aware Live Operation Checkers",
      "Beautiful Price Menus with Premium Typographies",
      "Fluid Layout Scaling across all desktop & mobile browsers",
    ],
    heroImage: "/assets/projects/pizzeria38.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/pizzeria-38-landing-page",
    liveLink: "https://pizzeria-38.pages.dev",
    frameworks: [
      { id: 1, name: "HTML5" },
      { id: 2, name: "CSS3" },
      { id: 3, name: "Vanilla ES6 JS" },
      { id: 4, name: "Cloudflare Pages Setup" },
    ],
  },
  {
    id: 11,
    slug: "noirateliercafe",
    name: "Noir Atelier Café",
    tagline: "Sensory Editorial Branding & Booking Portal for Luxury Cafés ☕",
    category: "landing",
    year: "2025",
    status: "Deployed",
    role: "Lead UI Architect",
    description:
      "Designed for a luxury café and specialty roaster requiring a sensory digital presence to showcase premium single-origin beans and attract discerning coffee connoisseurs. We designed a dark-themed, ultra-minimalist booking portal featuring highly responsive sensory description grids, interactive café maps, and automated operation hours calculators, delivering a premium brand experience that drives weekend foot traffic.",
    challenges: [
      {
        title: "Sensory Editorial Grid",
        description: "Laying out sensory descriptions and typography menu variables cleanly in modular, ultra-responsive CSS grids.",
      },
      {
        title: "Instant Site Load Times",
        description: "Eliminating unused styling lines and optimizing custom Google Fonts load pipelines to score perfect 100 on Lighthouse Performance.",
      },
    ],
    highlights: [
      "Ultra-Sleek Pitch-Black Aesthetic with Gold Accents",
      "Live Booking Anchor Triggers & Map Integrations",
      "Responsive Sensory Beans & Brews Pricing Menus",
      "Lightweight Performance Footprints under 20KB total transfer",
    ],
    heroImage: "/assets/projects/noirateliercafe.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/noir-atelier-cafe",
    liveLink: "https://noir-atelier-cafe.pages.dev",
    frameworks: [
      { id: 1, name: "HTML5" },
      { id: 2, name: "CSS3" },
      { id: 3, name: "Vanilla ES6 JS" },
      { id: 4, name: "PWA Assets" },
      { id: 5, name: "Cloudflare Pages Setup" },
    ],
  },
  {
    id: 12,
    slug: "margherita",
    name: "Pizzeria Margherita",
    tagline: "Traditional Culinary Showcase & Responsive Digital Menu Platform 🇮🇹",
    category: "landing",
    year: "2025",
    status: "Deployed",
    role: "Front-End Developer",
    description:
      "Commissioned by a traditional family pizzeria in Italy seeking to expand their online presence to reach English-speaking tourists while preserving their culinary heritage. We designed and built a bilingual showcase landing page featuring a highly responsive, custom client-side menu category filter, live shop hours checkers, and friction-free direct-contact channels to ensure seamless reservation booking.",
    challenges: [
      {
        title: "Modular Menu Tab Filter",
        description: "Building a responsive, client-side category filter to instantly toggle pizzas, desserts, and drinks with smooth transitions.",
      },
      {
        title: "High-Speed Static Serving",
        description: "Setting up security headers and cache control policies on Cloudflare Pages to guarantee page responses under 50ms.",
      },
    ],
    highlights: [
      "Warm Traditional Italian Palette with Modern Typography",
      "Instant Menu Category Toggle Triggers",
      "Embedded Security & Cache Policies via Wrangler Configs",
      "Fluid Viewport Sizing from massive monitors to mobile devices",
    ],
    heroImage: "/assets/projects/margherita.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/margherita-landing-page",
    liveLink: "https://margherita-landing-page.pages.dev",
    frameworks: [
      { id: 1, name: "HTML5" },
      { id: 2, name: "CSS3" },
      { id: 3, name: "Vanilla ES6 JS" },
      { id: 4, name: "Cloudflare Pages Setup" },
    ],
  },
  {
    id: 13,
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
    id: 14,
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
    id: 15,
    slug: "eularian-bots",
    name: "EULARIAN BOTS",
    tagline: "Interactive 3D Web Experience & Next-Gen Robotics Showcase 🤖",
    category: "frontend",
    year: "2025",
    status: "Deployed",
    role: "Frontend Developer",
    description:
      "Developed for an innovative robotics enterprise needing a high-impact digital platform to showcase their AI-powered automation solutions to venture investors and enterprise clients. We architected a Next.js landing page centered around an interactive Spline 3D robot mockup embedded directly into the hero section. Leveraged advanced asset pre-rendering and scroll-driven storytelling animations to convey cutting-edge engineering precision.",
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
    liveLink: "https://eularian-bots.vercel.app",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Spline 3D" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Framer Motion" },
    ],
  },
  {
    id: 16,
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
    id: 17,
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
    id: 18,
    slug: "nuvetica",
    name: "NUVETICA",
    tagline: "Sleek High-Conversion B2B SaaS Digital Brand Showcase 📈",
    category: "landing",
    year: "2025",
    status: "Landing Site Prototype",
    role: "Frontend Developer",
    description:
      "Commissioned by a next-gen B2B SaaS startup to design and build a modern, high-conversion landing page to drive beta-list signups. We designed a premium digital brand showcase utilizing bold typographic hierarchies, complex mesh gradients, and fluid interactive transitions. Engineered with modular React components to provide an exceptionally lightweight, hyper-fast foundation that perfectly communicates their product's core value proposition.",
    highlights: [
      "Bold typographic hierarchy",
      "Gradient mesh backgrounds",
      "Component-driven architecture",
    ],
    heroImage: "/assets/projects/nuvetica.png",
    gallery: [],
    githubLink: "https://github.com/V1b3Harshal/nuvetica",
    liveLink: "https://nuvetica-7wj.pages.dev",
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