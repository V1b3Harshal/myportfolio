import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Icon } from "@iconify/react/dist/iconify.js";

const Hero = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const titleWrapperRef = useRef(null);
  const fadeGroupRef = useRef(null);
  const fadeGroupWrapperRef = useRef(null);
  const quoteRef = useRef(null);

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useGSAP(() => {
    // ALWAYS set initial state immediately so nothing flashes
    gsap.set(titleRef.current, { y: 100, opacity: 0 });
    gsap.set(fadeGroupRef.current.children, { y: 30, opacity: 0 });
    gsap.set(quoteRef.current, { x: -20, opacity: 0 });

    // ONLY play the entrance animation sequence when the video is fully loaded
    if (isVideoLoaded) {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.to(titleRef.current, {
        y: 0,
        opacity: 1,
        duration: 1.5,
        delay: 0.2,
      }).to(
        quoteRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
        },
        "-=1.0"
      ).to(
        fadeGroupRef.current.children,
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
        },
        "-=0.8"
      );
    }

    // Scroll trigger: Subtle parallax movement on the bottom elements, no fade out
    gsap.to(fadeGroupWrapperRef.current, {
      y: -80,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top", 
        end: "bottom top",  
        scrub: true,       
      }
    });

    // Subtle parallax on the main name WRAPPER
    gsap.to(titleWrapperRef.current, {
      y: -50,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });
  }, { dependencies: [isVideoLoaded], scope: containerRef });

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative flex flex-col justify-between w-full min-h-[100svh] overflow-hidden px-6 py-6 md:px-12 md:py-8"
    >
      {/* Preloader Overlay: hides the empty background until video is ready */}
      <div 
        className={`absolute inset-0 z-50 bg-[#050505] transition-opacity duration-1000 pointer-events-none flex items-center justify-center ${isVideoLoaded ? 'opacity-0' : 'opacity-100'}`}
      >
        <div className="w-5 h-5 border-[1.5px] border-white/10 border-t-white/80 rounded-full animate-spin"></div>
      </div>

      {/* Background Video with subtle cinematic color filters restored to visible levels */}
      <video
        className="absolute inset-0 w-full h-full object-cover -z-50 brightness-[0.85] contrast-[1.1] saturate-[0.7]"
        src="/assets/hero-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        onCanPlayThrough={() => setIsVideoLoaded(true)}
      />
      
      {/* Full-screen subtle dark tint for contrast */}
      <div className="absolute inset-0 bg-black/20 -z-40 pointer-events-none" />
      
      {/* Vignette Blur Effect: Center is clear, edges are blurred */}
      <div 
        className="absolute inset-0 backdrop-blur-[6px] -z-40 pointer-events-none"
        style={{
          maskImage: 'radial-gradient(circle at center, transparent 20%, black 80%)',
          WebkitMaskImage: 'radial-gradient(circle at center, transparent 20%, black 80%)'
        }}
      />

      {/* Smooth fade into the next section */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black to-transparent -z-40 pointer-events-none" />

      {/* Header spacing */}
      <div className="w-full h-12"></div>

      {/* Top Left Quote */}
      <div ref={quoteRef} className="absolute top-24 left-6 md:top-32 md:left-12 z-20 max-w-[200px] md:max-w-[280px]">
        <p className="font-sans-wide text-white/60 text-[9px] md:text-[11px] leading-relaxed italic border-l-[1.5px] border-gold/50 pl-3 md:pl-4">
          "Self-taught because the traditional path is too slow. Skipping the degree to build premium web experiences that actually hit different."
        </p>
      </div>

      {/* Main Content Area - Bottom aligned layout restored */}
      <div className="relative z-10 w-full flex flex-col justify-end flex-grow pt-16 md:pt-24 pb-4 md:pb-8">
        
        {/* Massive Typography Name with absolute R circle */}
        <div ref={titleWrapperRef} className="w-full flex justify-center items-center overflow-visible mb-4 md:mb-10">
          <h1 
            ref={titleRef} 
            className="relative inline-block font-title font-medium text-white text-center select-none leading-none tracking-tight pr-8 md:pr-24 overflow-visible whitespace-nowrap"
            style={{ fontSize: "clamp(3.3rem, 16vw, 11rem)" }}
          >
            Harshal Raj
            <span className="absolute top-0 right-0 flex items-center justify-center border-[2px] md:border-[5px] border-white rounded-full w-6 h-6 sm:w-10 sm:h-10 md:w-16 md:h-16 text-[10px] sm:text-sm md:text-3xl font-extrabold select-none transform translate-y-0.5 md:translate-y-2 leading-none">
              <span>R</span>
            </span>
          </h1>
        </div>

        {/* Grouping of all auxiliary elements that fade out on scroll */}
        <div ref={fadeGroupWrapperRef}>
          <div ref={fadeGroupRef} className="w-full flex flex-col gap-4 md:gap-8 max-w-7xl mx-auto">
          
          {/* Three columns matching the design specs, now perfectly horizontal on mobile too */}
          <div className="grid grid-cols-3 gap-3 md:gap-12 w-full px-2 md:px-0">
            
            {/* Column 1 */}
            <div className="relative flex flex-col items-start text-left pt-1 md:pt-1.5 pl-1.5 md:pl-2 w-full">
              <div className="absolute top-0 left-0 w-2 h-2 md:w-3 md:h-3 border-t-[1.5px] md:border-t-[2px] border-l-[1.5px] md:border-l-[2px] border-gold" />
              <h3 className="font-title text-white font-medium text-[10px] sm:text-xs md:text-lg tracking-wider uppercase mb-1.5 md:mb-2 line-clamp-1">
                &copy;2026
              </h3>
              <p className="font-sans-wide text-white/50 text-[8px] sm:text-[10px] md:text-[13px] leading-snug md:leading-relaxed">
                I engineer high-performance, SEO-optimized web applications and scalable platforms that convert traffic into revenue.
              </p>
            </div>

            {/* Column 2 */}
            <div className="relative flex flex-col items-start text-left pt-1 md:pt-1.5 pl-1.5 md:pl-2 w-full">
              <div className="absolute top-0 left-0 w-2 h-2 md:w-3 md:h-3 border-t-[1.5px] md:border-t-[2px] border-l-[1.5px] md:border-l-[2px] border-gold" />
              <h3 className="font-title text-white font-medium text-[10px] sm:text-xs md:text-lg tracking-wider uppercase mb-1.5 md:mb-2 line-clamp-1">
                Expertise
              </h3>
              <p className="font-sans-wide text-white/50 text-[8px] sm:text-[10px] md:text-[13px] leading-snug md:leading-relaxed">
                I specialize in modern JavaScript, AI-driven logic, and bleeding-edge frontend architectures to build lightning-fast systems.
              </p>
            </div>

            {/* Column 3 */}
            <div className="relative flex flex-col items-start text-left pt-1 md:pt-1.5 pl-1.5 md:pl-2 w-full">
              <div className="absolute top-0 left-0 w-2 h-2 md:w-3 md:h-3 border-t-[1.5px] md:border-t-[2px] border-l-[1.5px] md:border-l-[2px] border-gold" />
              <h3 className="font-title text-white font-medium text-[10px] sm:text-xs md:text-lg tracking-wider uppercase mb-1.5 md:mb-2 line-clamp-1">
                Creative Dev
              </h3>
              <p className="font-sans-wide text-white/50 text-[8px] sm:text-[10px] md:text-[13px] leading-snug md:leading-relaxed">
                Fusing technical precision with brutalist aesthetics. I craft accessible, interactive UI/UX experiences that truly stand out.
              </p>
            </div>

          </div>

          {/* Tech Stack Badge List - Centered */}
          <div className="flex flex-wrap justify-center gap-1.5 md:gap-3 w-full border-t border-white/10 pt-4 md:pt-8 pb-2 md:pb-4 px-2">
            
            <div className="flex items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-5 md:py-3 bg-[#111] border border-white/10 rounded-none text-white/80 font-sans-wide text-[8px] sm:text-[10px] md:text-xs tracking-wider uppercase hover:bg-white/10 transition-colors cursor-pointer select-none">
              <Icon icon="lucide:layers" className="w-2.5 h-2.5 md:w-4 md:h-4 text-blue-400" />
              Full-Stack
            </div>
            
            <div className="flex items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-5 md:py-3 bg-[#111] border border-white/10 rounded-none text-white/80 font-sans-wide text-[8px] sm:text-[10px] md:text-xs tracking-wider uppercase hover:bg-white/10 transition-colors cursor-pointer select-none">
              <Icon icon="lucide:bot" className="w-2.5 h-2.5 md:w-4 md:h-4 text-emerald-400" />
              AI Agents
            </div>

            <div className="flex items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-5 md:py-3 bg-[#111] border border-white/10 rounded-none text-white/80 font-sans-wide text-[8px] sm:text-[10px] md:text-xs tracking-wider uppercase hover:bg-white/10 transition-colors cursor-pointer select-none">
              <Icon icon="lucide:zap" className="w-2.5 h-2.5 md:w-4 md:h-4 text-amber-400" />
              Edge
            </div>

            <div className="flex items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-5 md:py-3 bg-[#111] border border-white/10 rounded-none text-white/80 font-sans-wide text-[8px] sm:text-[10px] md:text-xs tracking-wider uppercase hover:bg-white/10 transition-colors cursor-pointer select-none">
              <Icon icon="lucide:cloud" className="w-2.5 h-2.5 md:w-4 md:h-4 text-purple-400" />
              Cloud
            </div>

            <div className="flex items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-5 md:py-3 bg-[#111] border border-white/10 rounded-none text-white/80 font-sans-wide text-[8px] sm:text-[10px] md:text-xs tracking-wider uppercase hover:bg-white/10 transition-colors cursor-pointer select-none">
              <Icon icon="lucide:hexagon" className="w-2.5 h-2.5 md:w-4 md:h-4 text-rose-400" />
              WebGL
            </div>

            <div className="flex items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-5 md:py-3 bg-[#111] border border-white/10 rounded-none text-white/80 font-sans-wide text-[8px] sm:text-[10px] md:text-xs tracking-wider uppercase hover:bg-white/10 transition-colors cursor-pointer select-none">
              <Icon icon="lucide:layout-template" className="w-2.5 h-2.5 md:w-4 md:h-4 text-cyan-400" />
              UI/UX
            </div>

          </div>

        </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;