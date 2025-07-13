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

  Outside of coding, I recharge with:  
  ♟️ Chess — refining strategic thinking & mental endurance  
  🎮 CoDMobile — honing quick decision-making, teamwork & leadership`;

  const imgRef = useRef(null);

  useGSAP(() => {
    // Section scale on scroll
    gsap.to("#about", {
      scale: 0.95,
      scrollTrigger: {
        trigger: "#about",
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    // Clip-path reveal for image
    gsap.set(imgRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
    });
    gsap.to(imgRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: { trigger: imgRef.current },
    });
  });

  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl">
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
            src="images/man.png"
            alt="man"
            className="w-full aspect-square object-cover object-top"
          />
        </div>

        {/* Text container: uses remaining space, with padding for breathing room */}
        <div className="flex-1 lg:pl-12">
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
