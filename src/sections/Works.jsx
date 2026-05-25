import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Icon } from "@iconify/react/dist/iconify.js";
import { projects, projectCategories } from "../constants";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import ProjectPostModal from "../components/ProjectPostModal";

const Works = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 3;

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setCurrentPage(1); // Reset to first page on category change
  };

  const text = `Featured projects that have been meticulously
    crafted with passion to drive
    results and impact.`;

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  // Pagination logic
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  useGSAP(() => {
    // Animations for project cards removed as per user request for maximum efficiency
    // and reliability across pagination changes.
  }, [currentProjects]);

  return (
    <>
      <section id="work" className="flex flex-col min-h-screen overflow-x-hidden bg-[#e5e5e0]">
        <AnimatedHeaderSection
          subTitle="Logic meets Aesthetics, Seamlessly"
          title="Works"
          text={text}
          textColor="text-black"
          withScrollTrigger
        />

        {/* Category Filter */}
        <div className="px-5 sm:px-10 mb-12 sm:mb-20 max-w-7xl mx-auto w-full">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-black/10 pb-4">
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative pb-4 text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer select-none ${
                  activeCategory === cat.id
                    ? "text-black font-black"
                    : "text-black/40 hover:text-black"
                }`}
              >
                {cat.label}
                {activeCategory === cat.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Minimalist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 px-5 sm:px-10 pb-16 max-w-7xl mx-auto w-full">
          {currentProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group flex flex-col gap-5 cursor-pointer project-card"
            >
              {/* Premium Simulated Web Preview Window */}
              <div className="w-full aspect-[4/3] bg-white overflow-hidden rounded-2xl relative border border-black/[0.06] shadow-sm flex flex-col group-hover:shadow-xl transition-all duration-500 group-hover:border-black/20">
                {/* Clean Flat Browser Header */}
                <div className="h-8 bg-[#f4f4f3] border-b border-black/[0.06] flex items-center justify-between px-4 select-none shrink-0">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-black/10" />
                    <span className="w-2.5 h-2.5 rounded-full bg-black/10" />
                    <span className="w-2.5 h-2.5 rounded-full bg-black/10" />
                  </div>
                  <div className="text-[10px] font-bold text-black/40 tracking-wider truncate px-2 max-w-[150px] sm:max-w-[200px]">
                    {project.liveLink ? project.liveLink.replace(/^https?:\/\//, "") : `${project.slug}.app`}
                  </div>
                  <div className="w-9" />
                </div>
                
                {/* Image Panel */}
                <div className="flex-1 w-full overflow-hidden relative bg-[#f4f4f3]">
                  {/* Status Badge */}
                  <div className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest shadow-sm backdrop-blur-md border ${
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
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Card Meta */}
              <div className="flex flex-col px-1 flex-1">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-black/40 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em]">
                    {project.category} · {project.year}
                  </p>
                  
                  {/* Quick Links on Card */}
                  <div className="flex items-center gap-3">
                    {project.githubLink && (
                      <a 
                        href={project.githubLink} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-black/30 hover:text-black transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Icon icon="lucide:github" className="w-[18px] h-[18px]" />
                      </a>
                    )}
                    {project.liveLink && (
                      <a 
                        href={project.liveLink} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-black/30 hover:text-black transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Icon icon="lucide:external-link" className="w-[18px] h-[18px]" />
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="text-black text-2xl font-bold tracking-tight leading-tight mb-2 group-hover:text-black/70 transition-colors">
                  {project.name}
                </h3>
                
                <p className="text-black/60 text-sm leading-relaxed mb-5 line-clamp-2">
                  {project.tagline}
                </p>

                {/* Tech Stack Badges on Card */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.frameworks.slice(0, 3).map((fw) => (
                    <span
                      key={fw.id}
                      className="px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-black/50 bg-black/[0.03] rounded-md"
                    >
                      {fw.name}
                    </span>
                  ))}
                  {project.frameworks.length > 3 && (
                    <span className="px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-black/50 bg-black/[0.03] rounded-md">
                      +{project.frameworks.length - 3}
                    </span>
                  )}
                </div>
                
                <div className="mt-auto">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black/50 group-hover:text-black transition-colors">
                    View Project <Icon icon="lucide:arrow-right" className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 pb-20">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-full border border-black/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black hover:text-white transition-colors"
            >
              <Icon icon="lucide:chevron-left" className="w-5 h-5" />
            </button>
            
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  className={`w-8 h-8 rounded-full text-xs font-bold transition-colors ${
                    currentPage === i + 1
                      ? "bg-black text-white"
                      : "bg-black/5 text-black/40 hover:bg-black/10"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-full border border-black/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black hover:text-white transition-colors"
            >
              <Icon icon="lucide:chevron-right" className="w-5 h-5" />
            </button>
          </div>
        )}
      </section>

      {/* Detail Post Modal */}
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