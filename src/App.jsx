import React, { useEffect, useState, Suspense, lazy } from "react";
import { ReactLenis } from "lenis/react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import { useProgress } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger globally
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Lazy load heavy sections
const Services = lazy(() => import("./sections/Services"));
const Works = lazy(() => import("./sections/Works"));
const About = lazy(() => import("./sections/About"));
const ServiceSummary = lazy(() => import("./sections/ServiceSummary"));
const CinematicFooter = lazy(() => import("./components/CinematicFooter"));

const App = () => {
  const { progress } = useProgress();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        setIsReady(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  return (
    <ReactLenis root options={{ 
      lerp: 0.1, 
      duration: 1.5, 
      smoothWheel: true,
      // Disable smooth scroll on mobile devices for better performance/snappiness
      touchMultiplier: 0, 
    }}>
      <div className="app-wrapper relative w-screen min-h-screen">
        {!isReady && (
          <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black text-white transition-opacity duration-700 font-light">
            <p className="mb-4 text-xl tracking-widest animate-pulse">
              {progress === 100 ? "Ready" : "Loading Presence"}
            </p>
            <div className="relative h-1 overflow-hidden rounded w-60 bg-white/20">
              <div
                className="absolute top-0 left-0 h-full transition-all duration-300 bg-white"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
        <div
          className={`${
            isReady ? "opacity-100" : "opacity-0"
          } transition-opacity duration-1000`}
        >
          <Navbar />
          <Hero />
          <Suspense fallback={<div className="min-h-screen bg-black"></div>}>
            <ServiceSummary />
            <Services />
            <About />
            <Works />
            <CinematicFooter />
          </Suspense>
        </div>
      </div>
    </ReactLenis>
  );
};

export default App;