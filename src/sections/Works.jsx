import { useRef, useState, useEffect } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../constants";
import { AnimatedTextLines } from "../components/AnimatedTextLines";

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const Works = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const text = `A curated showcase of high-fidelity platforms and custom web applications, 
    designed to demonstrate clean architecture, beautiful micro-interactions, and visual excellence.`;

  useGSAP(() => {
    // Header Reveal Animation (matching AnimatedHeaderSection exactly)
    const isDesktop = window.innerWidth > 768;
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: isDesktop ? "top 90%" : "top 95%",
        end: isDesktop ? "top 40%" : undefined,
        scrub: isDesktop ? 1 : false,
      }
    });

    headerTl.from(".works-header-context", {
      y: isDesktop ? "20vh" : "10vh",
      opacity: 0,
      ease: "power2.out",
    });

    headerTl.from(
      ".works-header-content",
      {
        opacity: 0,
        y: isDesktop ? 60 : 30,
        ease: "power2.out",
      },
      "<+0.1"
    );

    const cards = gsap.utils.toArray(".work-card");
    if (!cards.length) return;

    // Reset all cards except the first one to be fully off-screen at the bottom
    cards.forEach((card, index) => {
      if (index > 0) {
        gsap.set(card, { yPercent: 130 });
      }
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".works-sticky-track",
        // Match CSS sticky top values: top-[220px] on desktop, top-[180px] on mobile
        start: isDesktop ? "top 220px" : "top 180px", 
        end: "bottom bottom",
        // Use true instead of 1 so it perfectly syncs with the user's finger on mobile (Lenis handles the smoothing)
        scrub: true, 
        invalidateOnRefresh: true,
      }
    });

    // Build the stacking timeline
    cards.forEach((card, index) => {
      if (index === 0) return;
      
      const prevCard = cards[index - 1];
      
      // Animate previous card: scale down, float up slightly, fade out into the background
      tl.to(prevCard, {
        scale: 0.93,
        opacity: 0,
        yPercent: -15,
        duration: 1,
        ease: "power1.inOut",
      }, `card-${index}`);
      
      // Animate current card: slide up to center
      tl.to(card, {
        yPercent: 0,
        duration: 1,
        ease: "power1.inOut",
      }, `card-${index}`);
    });
  }, { scope: containerRef });

  return (
    <>
      <section 
        id="work" 
        ref={containerRef}
        className="flex flex-col min-h-screen bg-[#e5e5e0] relative"
      >
        {/* Sticky Header Section */}
        {/* The title and line remain pinned to the top of the viewport when inside #work */}
        <div className="sticky top-0 z-30 bg-[#e5e5e0] w-full">
          <div className="works-header-context">
            {/* Mask Container */}
            <div style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>
              <div className="works-header-content flex flex-col justify-center gap-12 pt-16 sm:gap-16">
                <p className="text-sm font-light tracking-[0.5rem] uppercase px-10 text-black">
                  Logic meets Aesthetics, Seamlessly
                </p>
                <div className="px-10">
                  <h2 className="flex flex-col gap-12 uppercase banner-text-responsive sm:gap-16 md:block text-black">
                    <span>Works</span>
                  </h2>
                </div>
              </div>
            </div>

            {/* Relative container with line */}
            <div className="relative px-10 text-black">
              <div className="absolute inset-x-0 border-t-2 border-black" />
            </div>
          </div>
        </div>

        {/* Description Text block (scrolls naturally and disappears behind the sticky header) */}
        <div className="px-5 sm:px-10 py-16 text-end">
          <AnimatedTextLines
            text={text}
            className="font-light uppercase value-text-responsive text-black max-w-5xl ml-auto"
          />
        </div>

        {/* Cinematic Pinned Stacking Track */}
        <div 
          className="works-sticky-track relative w-full"
          style={{ height: isMobile ? `${projects.length * 130}vh` : `${projects.length * 90}vh` }}
        >
          {/* CSS Pinned Sticky Cards Wrapper (pins right below the sticky header) */}
          <div className="sticky top-[180px] sm:top-[220px] w-full h-[calc(100vh-180px)] sm:h-[calc(100vh-220px)] overflow-hidden flex items-center justify-center">
            {/* Cards Center Stage */}
            <div className="relative w-full max-w-7xl h-[85%] max-h-[750px] px-5 sm:px-10">
              {projects.map((project, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={project.id}
                    style={{ zIndex: index + 10 }}
                    className="work-card absolute inset-x-5 sm:inset-x-10 inset-y-0 bg-[#ebebe6] border border-black/[0.06] rounded-none p-6 sm:p-10 lg:p-16 flex flex-col lg:flex-row items-center gap-8 sm:gap-12 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Visual Media Panel */}
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-full lg:w-[55%] h-[42%] lg:h-full rounded-none relative border border-black/[0.06] shadow-sm hover:shadow-xl transition-all duration-500 hover:border-black/20 overflow-hidden cursor-pointer shrink-0 group block ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      {/* Viewport View */}
                      <div className="w-full h-full overflow-hidden relative bg-[#f4f4f3]">
                        {/* Status Badge */}
                        <div className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-none text-[8px] font-black uppercase tracking-widest shadow-sm border ${
                          project.status === "Deployed" 
                            ? "bg-gold text-black border-gold/10" 
                            : "bg-black text-white border-black/10"
                        }`}>
                          {project.status}
                        </div>

                        <img
                          src={project.heroImage}
                          alt={project.name}
                          loading={index < 12 ? "eager" : "lazy"}
                          {...(index < 12 ? { fetchPriority: "high" } : {})}
                          className="absolute top-0 left-0 w-full h-auto min-h-full object-cover object-top scroll-on-hover"
                        />
                      </div>
                    </a>

                    {/* Narrative Details Block */}
                    <div
                      className={`w-full lg:w-[45%] h-[58%] lg:h-full flex flex-col justify-center overflow-y-auto lg:overflow-visible pr-1 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      {/* Category & Year */}
                      <div className="flex items-center gap-3 mb-2 lg:mb-3">
                        <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-black/40">
                          {project.category}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-black/20" />
                        <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-black/40">
                          {project.year}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl sm:text-3xl lg:text-5xl font-black text-black tracking-tight leading-none mb-2 lg:mb-4 hover:text-gold transition-colors">
                        <a href={project.liveLink} target="_blank" rel="noreferrer" className="hover:underline">
                          {project.name}
                        </a>
                      </h3>

                      {/* Tagline */}
                      <p className="text-black/85 text-xs sm:text-sm lg:text-base font-semibold leading-tight mb-2 lg:mb-4">
                        {project.tagline}
                      </p>

                      {/* High-level Description */}
                      <p className="text-black/60 text-[11px] lg:text-xs leading-relaxed mb-4 hidden sm:block">
                        {project.description}
                      </p>

                      {/* Highlights List */}
                      {project.highlights && (
                        <ul className="flex flex-col gap-1.5 mb-4 lg:mb-6 hidden md:flex">
                          {project.highlights.slice(0, 3).map((hl, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-[10px] lg:text-xs text-black/70">
                               <Icon icon="lucide:check-circle-2" className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Technology Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-5 lg:mb-6">
                        {project.frameworks.slice(0, 5).map((fw) => (
                          <span
                            key={fw.id}
                            className="px-2 py-0.5 text-[8px] lg:text-[9px] font-black uppercase tracking-wider text-black/50 bg-black/[0.04] rounded-none"
                          >
                            {fw.name}
                          </span>
                        ))}
                        {project.frameworks.length > 5 && (
                          <span className="px-2 py-0.5 text-[8px] lg:text-[9px] font-black uppercase tracking-wider text-black/50 bg-black/[0.04] rounded-none">
                            +{project.frameworks.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Navigation Call-to-actions */}
                      <div className="flex items-center">
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="p-3 border border-black text-black hover:bg-black hover:text-white transition-all duration-300 cursor-pointer group/btn"
                            title="Explore Platform"
                          >
                            <Icon icon="lucide:arrow-up-right" className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Works;