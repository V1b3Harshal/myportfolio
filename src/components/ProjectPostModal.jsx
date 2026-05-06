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
<<<<<<< HEAD
      <div className="w-full max-w-3xl min-h-screen bg-[#0a0a0a] flex flex-col relative px-5 sm:px-10 py-12 sm:py-20">
        
=======
      <div className="w-full max-w-5xl min-h-screen bg-[#0a0a0a] flex flex-col relative px-5 sm:px-10 py-12 sm:py-20">
        
        {/* Fixed Close Button for easy exit */}
        <button 
          onClick={onClose}
          className="fixed top-6 right-6 sm:top-10 sm:right-10 z-[10000] w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 group shadow-2xl"
          aria-label="Close modal"
        >
          <Icon icon="lucide:x" className="w-6 h-6 transition-transform group-hover:rotate-90" />
        </button>

>>>>>>> 89abe10 (feat: comprehensive portfolio overhaul - integrated HPRIME flagship, updated EMS with real tech specs, optimized 3D globe for mobile, and enhanced SEO)
        {/* Navigation */}
        <button 
          onClick={onClose}
          className="self-start flex items-center gap-2 text-white/50 hover:text-white transition-colors uppercase tracking-widest text-xs font-semibold mb-12 sm:mb-16"
        >
          <Icon icon="lucide:arrow-left" className="w-4 h-4" /> Back to works
        </button>

        {/* Header */}
        <div className="mb-8">
<<<<<<< HEAD
          <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-4">
            {project.category} — {project.year}
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            {project.name}
          </h2>
          <p className="text-white/60 text-lg sm:text-xl leading-relaxed">
=======
          <div className="flex items-center gap-3 mb-4">
            <p className="text-gold text-xs uppercase tracking-widest font-semibold">
              {project.category} — {project.year}
            </p>
            <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter border ${
              project.status === "Deployed" 
              ? "bg-gold/10 text-gold border-gold/20" 
              : "bg-white/5 text-white/40 border-white/10"
            }`}>
              {project.status}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
            {project.name}
          </h2>
          <p className="text-white/60 text-lg sm:text-2xl leading-relaxed max-w-3xl">
>>>>>>> 89abe10 (feat: comprehensive portfolio overhaul - integrated HPRIME flagship, updated EMS with real tech specs, optimized 3D globe for mobile, and enhanced SEO)
            {project.tagline}
          </p>
        </div>

<<<<<<< HEAD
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
=======
        {/* Hero Media */}
        <div className="w-full aspect-video sm:aspect-[16/9] bg-[#111] border border-white/5 rounded-3xl overflow-hidden mb-12 sm:mb-20 shadow-2xl">
          {project.heroImage.endsWith(".mp4") || project.heroImage.endsWith(".webm") ? (
            <video 
              src={project.heroImage} 
              autoPlay 
              muted 
              loop 
              playsInline 
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <img 
              src={project.heroImage} 
              alt={project.name} 
              className="w-full h-full object-cover object-top"
            />
          )}
        </div>

        {/* Content Body */}
        <div className="flex flex-col gap-12 sm:gap-20 pb-20">
          
          {/* Main Description */}
          <div className="max-w-4xl">
            <p className="text-white/80 text-xl sm:text-2xl leading-relaxed">
>>>>>>> 89abe10 (feat: comprehensive portfolio overhaul - integrated HPRIME flagship, updated EMS with real tech specs, optimized 3D globe for mobile, and enhanced SEO)
              {project.description}
            </p>
          </div>

          <div className="w-full h-px bg-white/10" />

          {/* Highlights & Tech Grid */}
<<<<<<< HEAD
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-white text-sm uppercase tracking-widest font-semibold mb-5">Key Features</h3>
              <ul className="flex flex-col gap-4">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/70 text-base leading-relaxed">
                    <span className="text-white/30 mt-1">•</span>
=======
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-white text-base uppercase tracking-widest font-bold mb-8 flex items-center gap-2">
                <span className="w-2 h-2 bg-gold rounded-full" /> Key Features
              </h3>
              <ul className="flex flex-col gap-6">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-white/70 text-lg sm:text-xl leading-relaxed">
                    <span className="text-gold/50 mt-2 text-sm">✦</span>
>>>>>>> 89abe10 (feat: comprehensive portfolio overhaul - integrated HPRIME flagship, updated EMS with real tech specs, optimized 3D globe for mobile, and enhanced SEO)
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
<<<<<<< HEAD
              <h3 className="text-white text-sm uppercase tracking-widest font-semibold mb-5">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.frameworks.map((fw) => (
                  <span key={fw.id} className="px-3 py-1.5 bg-[#111] border border-white/5 text-white/70 text-sm font-medium rounded-md">
=======
              <h3 className="text-white text-base uppercase tracking-widest font-bold mb-8 flex items-center gap-2">
                <span className="w-2 h-2 bg-gold rounded-full" /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.frameworks.map((fw) => (
                  <span key={fw.id} className="px-5 py-2.5 bg-white/5 border border-white/10 text-white/80 text-sm sm:text-base font-semibold rounded-xl hover:bg-white/10 transition-colors">
>>>>>>> 89abe10 (feat: comprehensive portfolio overhaul - integrated HPRIME flagship, updated EMS with real tech specs, optimized 3D globe for mobile, and enhanced SEO)
                    {fw.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

<<<<<<< HEAD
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
=======
          {/* Challenges & Solutions */}
          {project.challenges && project.challenges.length > 0 && (
            <>
              <div className="w-full h-px bg-white/10" />
              <div>
                <h3 className="text-white text-sm uppercase tracking-widest font-semibold mb-8">Challenges & Solutions</h3>
                <div className="flex flex-col gap-10">
                  {project.challenges.map((challenge, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <h4 className="text-white text-lg font-bold flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        {challenge.title}
                      </h4>
                      <p className="text-white/60 text-base leading-relaxed pl-4.5 border-l border-white/5">
                        {challenge.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Links & Credentials */}
          {(project.githubLink || project.liveLink || project.adminCredentials) && (
            <>
              <div className="w-full h-px bg-white/10" />
              
              <div className="flex flex-col gap-8">
                {/* Admin Credentials Alert/Badges */}
                {project.adminCredentials && (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                        <Icon icon="lucide:shield-check" className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg">{project.adminCredentials.role}</h4>
                        <p className="text-white/40 text-sm">Use these credentials to explore the admin dashboard</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <div 
                        onClick={() => {
                          navigator.clipboard.writeText(project.adminCredentials.id);
                          alert("ID Copied!");
                        }}
                        className="flex-1 min-w-[140px] bg-[#111] border border-white/5 p-4 rounded-xl cursor-pointer hover:bg-white/5 transition-colors group"
                      >
                        <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-1">Admin ID</p>
                        <div className="flex items-center justify-between">
                          <span className="text-white text-2xl font-black tracking-wider">{project.adminCredentials.id}</span>
                          <Icon icon="lucide:copy" className="w-4 h-4 text-white/20 group-hover:text-gold transition-colors" />
                        </div>
                      </div>

                      <div 
                        onClick={() => {
                          navigator.clipboard.writeText(project.adminCredentials.password);
                          alert("Password Copied!");
                        }}
                        className="flex-1 min-w-[140px] bg-[#111] border border-white/5 p-4 rounded-xl cursor-pointer hover:bg-white/5 transition-colors group"
                      >
                        <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-1">Password</p>
                        <div className="flex items-center justify-between">
                          <span className="text-white text-2xl font-black tracking-wider">{project.adminCredentials.password}</span>
                          <Icon icon="lucide:copy" className="w-4 h-4 text-white/20 group-hover:text-gold transition-colors" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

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
>>>>>>> 89abe10 (feat: comprehensive portfolio overhaul - integrated HPRIME flagship, updated EMS with real tech specs, optimized 3D globe for mobile, and enhanced SEO)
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
<<<<<<< HEAD
                  {project.gallery.map((img, i) => (
                    <div key={i} className="w-full bg-[#111] border border-white/5 rounded-xl overflow-hidden">
                      <img src={img} alt="" className="w-full h-auto object-contain" />
=======
                  {project.gallery.map((media, i) => (
                    <div key={i} className="w-full bg-[#111] border border-white/5 rounded-xl overflow-hidden">
                      {media.endsWith(".mp4") || media.endsWith(".webm") ? (
                        <video 
                          src={media} 
                          autoPlay 
                          muted 
                          loop 
                          playsInline 
                          className="w-full h-auto object-contain"
                        />
                      ) : (
                        <img src={media} alt="" className="w-full h-auto object-contain" />
                      )}
>>>>>>> 89abe10 (feat: comprehensive portfolio overhaul - integrated HPRIME flagship, updated EMS with real tech specs, optimized 3D globe for mobile, and enhanced SEO)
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

<<<<<<< HEAD
export default ProjectPostModal;
=======
export default ProjectPostModal;
>>>>>>> 89abe10 (feat: comprehensive portfolio overhaul - integrated HPRIME flagship, updated EMS with real tech specs, optimized 3D globe for mobile, and enhanced SEO)
