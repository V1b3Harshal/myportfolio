import { Canvas } from "@react-three/fiber";
import { Planet } from "../components/Planet";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { useRef, Suspense } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const planetWrapperRef = useRef(null);
  
  const text = `Next.js & React full-stack developer crafting responsive web apps
   and pixel-perfect hero sections
    that captivate and convert.`;

  useGSAP(() => {
    // Parallax for the planet only on desktop to prevent mobile scroll lag
    if (window.innerWidth > 768) {
      gsap.to(".hero-planet", {
        y: 150,
        rotationX: 0.5,
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }
  }, []);

  return (
    <section id="home" className="flex flex-col justify-end min-h-screen">
      <AnimatedHeaderSection
        subTitle={"404 No Bugs Found"}
        title={"Harshal Raj"}
        text={text}
        textColor={"text-black"}
      />
      <figure
        className="absolute inset-0 -z-50"
        style={{ width: "100vw", height: "100vh" }}
      >
        <Canvas
          shadows={!isMobile} // Disable shadows on mobile for stability
          dpr={isMobile ? [1, 1] : [1, 1.5]} // Lower DPR on mobile to prevent crashes
          performance={{ min: 0.5 }}
          gl={{ 
            antialias: !isMobile, 
            powerPreference: 'high-performance',
            alpha: true,
            preserveDrawingBuffer: true // Helps with some mobile browser rendering issues
          }}
          camera={{ position: [0, 0, -10], fov: 17.5, near: 1, far: 20 }}
        >
          <ambientLight intensity={0.5} />
          <group className="hero-planet">
            <Suspense fallback={null}>
              <Float speed={0.5}>
                <Planet scale={isMobile ? 0.7 : 1} />
              </Float>
            </Suspense>
          </group>
          <Environment resolution={isMobile ? 64 : 256}>
            <group rotation={[-Math.PI / 3, 4, 1]}>
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[0, 5, -9]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[0, 3, 1]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[-5, -1, -1]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[10, 1, 0]}
                scale={16}
              />
            </group>
          </Environment>
        </Canvas>
      </figure>
    </section>
  );
};

export default Hero;