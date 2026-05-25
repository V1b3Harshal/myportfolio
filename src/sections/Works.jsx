import { useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { projects } from "../constants";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import ProjectPostModal from "../components/ProjectPostModal";

const Works = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const text = `A curated showcase of high-fidelity platforms and custom web applications, 
    designed to demonstrate clean architecture, beautiful micro-interactions, and visual excellence.`;

  return (
    <>
      <section id="work" className="flex flex-col min-h-screen bg-[#e5e5e0] pb-24 sm:pb-36">
        <AnimatedHeaderSection
          subTitle="Logic meets Aesthetics, Seamlessly"
          title="Works"
          text={text}
          textColor="text-black"
          withScrollTrigger
        />

        {/* Cinematic Big Cards Grid */}
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-10 flex flex-col gap-24 sm:gap-40">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={project.id}
                className="group flex flex-col lg:flex-row items-center gap-10 sm:gap-16 w-full"
              >
                {/* Visual Media Panel */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className={`w-full lg:w-3/5 aspect-[16/10] bg-white overflow-hidden rounded-2xl relative border border-black/[0.06] shadow-sm hover:shadow-xl transition-all duration-500 hover:border-black/20 cursor-pointer ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {/* Flat Web Browser Header Bar */}
                  <div className="h-9 bg-[#f4f4f3] border-b border-black/[0.06] flex items-center justify-between px-4 select-none shrink-0">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-black/10" />
                      <span className="w-2.5 h-2.5 rounded-full bg-black/10" />
                      <span className="w-2.5 h-2.5 rounded-full bg-black/10" />
                    </div>
                    <div className="text-[10px] font-bold text-black/40 tracking-wider truncate px-2">
                      {project.liveLink ? project.liveLink.replace(/^https?:\/\//, "") : `${project.slug}.app`}
                    </div>
                    <div className="w-9" />
                  </div>

                  {/* Browser Viewport View */}
                  <div className="w-full h-[calc(100%-2.25rem)] overflow-hidden relative bg-[#f4f4f3]">
                    {/* Status Badge */}
                    <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-md text-[8px] sm:text-[9px] font-black uppercase tracking-widest shadow-sm border ${
                      project.status === "Deployed" 
                        ? "bg-gold text-black border-gold/10" 
                        : "bg-black text-white border-black/10"
                    }`}>
                      {project.status}
                    </div>

                    <img
                      src={project.heroImage}
                      alt={project.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-700"
                    />
                  </div>
                </div>

                {/* Narrative Details Block */}
                <div
                  className={`w-full lg:w-2/5 flex flex-col justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Category & Year */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-black/40">
                      {project.category}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-black/20" />
                    <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-black/40">
                      {project.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl sm:text-5xl font-black text-black tracking-tight leading-none mb-4 sm:mb-6">
                    {project.name}
                  </h3>

                  {/* Tagline */}
                  <p className="text-black/80 text-base sm:text-lg font-medium leading-snug mb-4">
                    {project.tagline}
                  </p>

                  {/* High-level Description */}
                  <p className="text-black/60 text-sm leading-relaxed mb-6 sm:mb-8 font-normal">
                    {project.description}
                  </p>

                  {/* Highlights List */}
                  {project.highlights && (
                    <ul className="flex flex-col gap-2 mb-6 sm:mb-8">
                      {project.highlights.slice(0, 3).map((hl, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-black/70">
                          <Icon icon="lucide:check-circle-2" className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.frameworks.slice(0, 6).map((fw) => (
                      <span
                        key={fw.id}
                        className="px-3 py-1 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-black/50 bg-black/[0.04] rounded-md"
                      >
                        {fw.name}
                      </span>
                    ))}
                    {project.frameworks.length > 6 && (
                      <span className="px-3 py-1 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-black/50 bg-black/[0.04] rounded-md">
                        +{project.frameworks.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Navigation Call-to-actions */}
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2.5 bg-black hover:bg-black/85 text-white text-xs font-black uppercase tracking-widest rounded-lg flex items-center gap-2 transition-all cursor-pointer shadow-sm hover:shadow"
                    >
                      <span>Case Study</span>
                      <Icon icon="lucide:arrow-right" className="w-4 h-4 text-gold" />
                    </button>

                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 border border-black/15 hover:border-black/30 hover:bg-black/5 text-black text-xs font-black uppercase tracking-widest rounded-lg flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <span>Live Preview</span>
                        <Icon icon="lucide:external-link" className="w-4 h-4 text-black/50" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedProject && (
        <ProjectPostModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
};

export default Works;