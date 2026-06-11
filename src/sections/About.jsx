import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const About = () => {
  const text = `Driven by elegant architecture and seamless UX,  
  I build scalable, high‑performance React & Next.js apps from prototype to production.`;
  
  const aboutText = `I’m obsessed with crafting fast, intuitive apps from pixel-perfect React front‑ends to rock‑solid serverless backends.  
  Every line of code carries a promise: quality users feel.
  
  I am a proud self-taught developer. While I graduated with a B.Tech in Computer Science in 2024, I quickly realized that traditional college is mostly a waste of time for real-world engineering. My true education came from relentlessly building projects, breaking things, and mastering the modern web stack on my own terms.

  Outside of coding, I recharge with:  
  ♟️ Chess — refining strategic thinking & mental endurance  
  🎮 CoDMobile — honing quick decision-making & teamwork
  ⚽ Football — staying active and appreciating team dynamics`;

  const imgRef = useRef(null);

  useGSAP(() => {
    // Only scale the section on Desktop to avoid mobile GPU stutter
    if (window.innerWidth > 768) {
      gsap.to("#about", {
        scale: 0.95,
        scrollTrigger: {
          trigger: "#about",
          start: "bottom 80%",
          end: "bottom 20%",
          scrub: true,
        },
        ease: "power1.inOut",
      });
    }

    // Smooth clip-path reveal for image on scroll
    gsap.fromTo(imgRef.current, 
      { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0 100%)",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top 95%",
          end: "top 40%",
          scrub: 1,
        },
        ease: "none",
      }
    );

    // Smooth reveal for about text
    gsap.from(".about-content", {
      opacity: 0,
      y: 30,
      scrollTrigger: {
        trigger: ".about-content",
        start: "top 95%",
        end: "top 70%",
        scrub: 1.5,
      },
    });
  });

  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl will-change-transform">
      <AnimatedHeaderSection
        subTitle="Cod with purpose, Built to scale"
        title="About"
        text={text}
        textColor="text-white"
        withScrollTrigger
      />

      <div className="flex flex-col lg:flex-row items-start justify-between gap-10 px-10 pb-16 text-xl font-light tracking-wide md:text-2xl lg:text-3xl text-white/60">
        {/* Image container: square, overflow-hidden, top-cropped so face is visible */}
        <div className="w-full max-w-xs lg:max-w-sm overflow-hidden rounded-3xl flex-shrink-0">
          <img
            ref={imgRef}
            src="/assets/profile-new.jpg"
            alt="Harshal Raj Profile"
            className="w-full aspect-square object-cover object-top"
          />
        </div>

        {/* Text container: uses remaining space, with padding for breathing room */}
        <div className="flex-1 lg:pl-12 about-content">
          <AnimatedTextLines
            text={aboutText}
            className="w-full text-left leading-relaxed whitespace-pre-wrap"
          />
        </div>
      </div>
    </section>
  );
};

export default About;