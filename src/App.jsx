import React, { Suspense, lazy, useEffect, useRef } from "react";
import { ReactLenis } from "lenis/react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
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
  const lenisRef = useRef();

  useEffect(() => {
    // Force scroll to top on reload so the Hero is always visible
    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Sync GSAP's internal ticker with Lenis's RAF (Request Animation Frame)
    // This is the official fix for stutter/jitter when smooth scrolling finishes
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
  
    gsap.ticker.add(update);
    // Disable GSAP's lag smoothing to prevent it from fighting Lenis
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis 
      ref={lenisRef}
      autoRaf={false} 
      root 
      options={{ 
        lerp: 0.15, 
        wheelMultiplier: 1.2,
        smoothWheel: true,
        // Disable smooth scroll on mobile devices for better performance/snappiness
        touchMultiplier: 0, 
      }}
    >
      <div className="app-wrapper relative w-screen min-h-screen">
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
    </ReactLenis>
  );
};

export default App;