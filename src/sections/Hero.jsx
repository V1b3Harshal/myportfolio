import { Canvas } from "@react-three/fiber";
import { Planet } from "../components/Planet";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { useRef, Suspense, useState, useEffect, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";

/**
 * GlobeCanvas is split into its own component so it can be fully
 * unmounted/remounted when scrolling back into view on mobile.
 * This guarantees a fresh WebGL context and avoids the "blank canvas"
 * bug caused by the browser suspending the context off-screen.
 */
const GlobeCanvas = ({ isMobile }) => {
  const canvasRef = useRef(null);
  const planetGroupRef = useRef(null);

  // Listen for WebGL context loss and attempt restore as a safety net
  const handleCreated = useCallback(({ gl }) => {
    const canvas = gl.domElement;

    const onContextLost = (e) => {
      e.preventDefault(); // Required to allow restore
      // Force restore after a short delay
      setTimeout(() => {
        try {
          const ext = gl.getContext
            ? null
            : canvas
                .getContext("webgl2")
                ?.getExtension("WEBGL_lose_context");
          if (ext) ext.restoreContext();
        } catch (_) {
          // silently fail — the remount strategy is the primary fix
        }
      }, 500);
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    return () => canvas.removeEventListener("webglcontextlost", onContextLost);
  }, []);

  useGSAP(() => {
    if (planetGroupRef.current && !isMobile) {
      gsap.to(planetGroupRef.current.position, {
        y: -1.8,
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
      gsap.to(planetGroupRef.current.rotation, {
        y: Math.PI * 0.5,
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }
  }, [isMobile]);

  return (
    <Canvas
      ref={canvasRef}
      shadows={!isMobile}
      dpr={isMobile ? [1, 1] : [1, 1.5]}
      performance={{ min: 0.5 }}
      gl={{
        antialias: !isMobile,
        powerPreference: "high-performance",
        alpha: true,
        preserveDrawingBuffer: true,
        // Instruct the browser NOT to discard context on visibility change
        failIfMajorPerformanceCaveat: false,
      }}
      camera={{ position: [0, 0, -10], fov: 17.5, near: 1, far: 20 }}
      onCreated={handleCreated}
    >
      <ambientLight intensity={0.5} />
      <group ref={planetGroupRef}>
        <Suspense fallback={null}>
          <Float speed={0.5}>
            <Planet scale={isMobile ? 0.7 : 1} />
          </Float>
        </Suspense>
      </group>
      <Environment resolution={isMobile ? 64 : 256}>
        <group rotation={[-Math.PI / 3, 4, 1]}>
          <Lightformer form="circle" intensity={2} position={[0, 5, -9]} scale={10} />
          <Lightformer form="circle" intensity={2} position={[0, 3, 1]} scale={10} />
          <Lightformer form="circle" intensity={2} position={[-5, -1, -1]} scale={10} />
          <Lightformer form="circle" intensity={2} position={[10, 1, 0]} scale={16} />
        </group>
      </Environment>
    </Canvas>
  );
};

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const figureRef = useRef(null);
  
  /**
   * `mountKey` is incremented each time we scroll BACK into the hero.
   * Changing the key forces React to fully unmount → remount GlobeCanvas,
   * creating a brand-new WebGL context — the most reliable fix for the
   * "blank canvas after scrolling away on mobile" bug.
   */
  const [mountKey, setMountKey] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const hasBeenHidden = useRef(false);

  useEffect(() => {
    const el = figureRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Coming back into view — if we were hidden, remount to get a fresh context
          if (hasBeenHidden.current) {
            setMountKey((k) => k + 1);
            hasBeenHidden.current = false;
          }
          setIsVisible(true);
        } else {
          // Left the viewport
          hasBeenHidden.current = true;
          setIsVisible(false);
        }
      },
      {
        // Use a generous threshold so we remount slightly before the user
        // can see the canvas, preventing any visible flash
        rootMargin: "200px 0px 200px 0px",
        threshold: 0,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);



  const text = `Next.js & React full-stack developer crafting responsive web apps
   and pixel-perfect hero sections
    that captivate and convert.`;

  return (
    <section id="home" className="flex flex-col justify-end min-h-screen">
      <AnimatedHeaderSection
        subTitle={"404 No Bugs Found"}
        title={"Harshal Raj"}
        text={text}
        textColor={"text-black"}
      />
      <figure
        ref={figureRef}
        className="absolute inset-0 -z-50"
        style={{ width: "100vw", height: "100vh" }}
      >
        {/*
          On mobile: only render the canvas when visible (or about to become
          visible via rootMargin). The key prop forces a full remount on
          returning, eliminating the stale/lost WebGL context.
          On desktop: always render (no context loss issues there).
        */}
        {(!isMobile || isVisible) && (
          <GlobeCanvas key={mountKey} isMobile={isMobile} />
        )}
      </figure>
    </section>
  );
};

export default Hero;