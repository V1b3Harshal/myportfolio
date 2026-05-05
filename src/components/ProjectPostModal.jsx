import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@iconify/react/dist/iconify.js";
import { ReactLenis } from "lenis/react";

const ProjectPostModal = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  if (!project) return null;

  return createPortal(
    <ReactLenis 
      className="fixed inset-0 z-[9999] isolate bg-[#0a0a0a] flex justify-center overflow-y-auto modal-scroll"
      options={{ lerp: 0.1, duration: 1.5 }}
    >
      <div className="w-full max-w-3xl min-h-screen bg-[#0a0a0a] flex flex-col relative px-5 sm:px-10 py-12 sm:py-20">
        
        {/* Navigation */}
        <button 
          onClick={onClose}
          className="self-start flex items-center gap-2 text-white/50 hover:text-white transition-colors uppercase tracking-widest text-xs font-semibold mb-12 sm:mb-16"
        >
          <Icon icon="lucide:arrow-left" className="w-4 h-4" /> Back to works
        </button>

        {/* Header */}
        <div className="mb-8">
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-4">
            {project.category} — {project.year}
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            {project.name}
          </h2>
          <p className="text-white/60 text-lg sm:text-xl leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Hero Image */}
        <div className="w-full aspect-video sm:aspect-[16/10] bg-[#111] border border-white/5 rounded-2xl overflow-hidden mb-12 sm:mb-16">
          <img 
            src={project.heroImage} 
            alt={project.name} 
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Content Body */}
        <div className="flex flex-col gap-12 sm:gap-16 pb-20">
          
          {/* Main Description */}
          <div className="max-w-none">
            <p className="text-white/80 text-lg sm:text-xl leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="w-full h-px bg-white/10" />

          {/* Highlights & Tech Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-white text-sm uppercase tracking-widest font-semibold mb-5">Key Features</h3>
              <ul className="flex flex-col gap-4">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/70 text-base leading-relaxed">
                    <span className="text-white/30 mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-white text-sm uppercase tracking-widest font-semibold mb-5">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.frameworks.map((fw) => (
                  <span key={fw.id} className="px-3 py-1.5 bg-[#111] border border-white/5 text-white/70 text-sm font-medium rounded-md">
                    {fw.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Links */}
          {(project.githubLink || project.liveLink) && (
            <>
              <div className="w-full h-px bg-white/10" />
              <div className="flex flex-wrap gap-4">
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="px-6 py-3.5 bg-[#111] border border-white/10 text-white rounded-lg text-sm font-medium hover:bg-white/5 transition-colors flex items-center gap-2">
                    <Icon icon="lucide:github" className="w-4 h-4" /> View Source
                  </a>
                )}
                {project.liveLink && (
                  <a href={project.liveLink} target="_blank" rel="noreferrer" className="px-6 py-3.5 bg-white text-black rounded-lg text-sm font-bold hover:bg-white/90 transition-colors flex items-center gap-2">
                    <Icon icon="lucide:external-link" className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
            </>
          )}

          {/* Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <>
              <div className="w-full h-px bg-white/10" />
              <div>
                <h3 className="text-white text-sm uppercase tracking-widest font-semibold mb-6">Gallery</h3>
                <div className="flex flex-col gap-6">
                  {project.gallery.map((img, i) => (
                    <div key={i} className="w-full bg-[#111] border border-white/5 rounded-xl overflow-hidden">
                      <img src={img} alt="" className="w-full h-auto object-contain" />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </ReactLenis>,
    document.body
  );
};

export default ProjectPostModal;