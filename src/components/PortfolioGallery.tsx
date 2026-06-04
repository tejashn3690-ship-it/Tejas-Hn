import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Maximize2, MapPin, Calendar, LayoutGrid, Eye, ArrowRightLeft, X, Video } from "lucide-react";
import { PROJECTS_DATA } from "../data";
import { Project } from "../types";

export default function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0-100 for Before & After
  const [sliderActiveProject, setSliderActiveProject] = useState<Project>(
    PROJECTS_DATA.find((p) => !!p.beforeImage) || PROJECTS_DATA[0]
  );
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);

  const categories = [
    { label: "All Works", value: "all" },
    { label: "Villas", value: "villas" },
    { label: "Apartments", value: "apartments" },
    { label: "Living Rooms", value: "living" },
    { label: "Bedrooms", value: "bedroom" },
    { label: "Kitchens", value: "kitchen" },
    { label: "Offices & Commercial", value: "office" },
  ];

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return PROJECTS_DATA;
    // Categorize or filter
    return PROJECTS_DATA.filter(
      (p) => p.category === activeCategory || (activeCategory === "office" && p.category === "office")
    );
  }, [activeCategory]);

  // Handle dragging slider
  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const offset = clientX - container.left;
    const percentage = Math.max(0, Math.min(100, (offset / container.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <div id="portfolio-gallery-module" className="space-y-12">
      {/* Before / After Transformation showcase */}
      <div className="bg-stone-900 border border-stone-800 text-stone-100 rounded-2xl overflow-hidden p-6 md:p-8" id="before-after-panel">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-6">
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Atelier Transformations</span>
            <h3 className="text-2xl md:text-3xl font-serif mt-1 font-light text-stone-100">Before & After Showcase</h3>
            <p className="text-xs text-stone-400 mt-2 leading-relaxed">
              Drag the slide bar to view how we convert dark shell spaces into modern, fluid luxury layouts with custom wood joinery and architectural light beams.
            </p>

            <div className="mt-5 space-y-2">
              <span className="text-[10px] uppercase font-mono text-stone-500 block">Select Project Room</span>
              <div className="flex gap-2.5">
                {PROJECTS_DATA.filter((p) => !!p.beforeImage).map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => {
                      setSliderActiveProject(proj);
                      setSliderPosition(50);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider uppercase border transition-all ${
                      sliderActiveProject.id === proj.id
                        ? "border-[#C5A059] bg-[#C5A059]/10 text-[#C5A059] font-bold"
                        : "border-stone-800 text-stone-400 hover:text-stone-200"
                    }`}
                    id={`before-after-select-${proj.id}`}
                  >
                    {proj.title.split(" ").slice(0, 2).join(" ")}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {/* Interactive Slider Area */}
            <div
              className="relative aspect-video w-full rounded-xl overflow-hidden select-none cursor-pointer border border-stone-850"
              onMouseMove={(e) => e.buttons === 1 && handleSliderMove(e)}
              onMouseDown={handleSliderMove}
              onTouchMove={handleSliderMove}
              id="clip-slider-container"
            >
              {/* After Image (Below) */}
              <img
                src={sliderActiveProject.image}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-4 right-4 text-[9px] tracking-widest font-mono uppercase bg-stone-900/80 border border-stone-800 text-[#C5A059] py-1 px-2.5 rounded z-10 transition-opacity">
                Crafted After
              </span>

              {/* Before Image (Above with clip path) */}
              <div
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{
                  clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                }}
              >
                <img
                  src={sliderActiveProject.beforeImage}
                  alt="Before"
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="absolute bottom-4 left-4 text-[9px] tracking-widest font-mono uppercase bg-stone-900/80 border border-stone-800 text-stone-400 py-1 px-2.5 rounded z-10 transition-opacity">
                Baseline Shell (Before)
              </span>

              {/* Split Line Indicator */}
              <div
                className="absolute inset-y-0 w-1 bg-white/75 cursor-ew-resize flex items-center justify-center z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-[#C5A059] border-2 border-white flex items-center justify-center shadow-lg -translate-x-1.5 shrink-0">
                  <ArrowRightLeft className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            </div>
            <p className="text-[10px] text-stone-500 font-mono text-center mt-2">
              *Hold click or slide mouse horizontally over the blueprint container above.*
            </p>
          </div>
        </div>
      </div>

      {/* masonry Categorised Showcase Grid */}
      <div className="space-y-8" id="masonry-grid-panel">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 dark:border-stone-850 pb-5">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Curated Portfolios</span>
            <h3 className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-50 mt-1 font-light">Featured Architecture Projects</h3>
          </div>

          <div className="flex flex-wrap gap-1 bg-stone-100 dark:bg-stone-950 p-1 rounded-xl" id="gallery-category-chips">
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => setActiveCategory(c.value)}
                className={`py-1.5 px-3 rounded-lg text-[10px] md:text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === c.value
                    ? "bg-[#C5A059] text-white font-semibold"
                    : "text-stone-555 hover:text-stone-850 dark:hover:text-stone-200"
                }`}
                id={`cat-chip-${c.value}`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="masonry-projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group relative rounded-2xl overflow-hidden bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-850 flex flex-col justify-between"
                id={`project-card-${project.id}`}
              >
                <div className="relative aspect-3/2 overflow-hidden bg-stone-100 dark:bg-stone-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="bg-white/90 text-stone-900 p-3 rounded-full hover:bg-white shadow-xl transform scale-90 group-hover:scale-100 transition-all font-mono text-xs uppercase font-bold tracking-widest flex items-center justify-center gap-1.5"
                      id={`zoom-project-${project.id}`}
                    >
                      <Eye className="w-4 h-4 text-[#C5A059]" /> View Details
                    </button>
                  </div>

                  <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-wider font-mono bg-stone-950/70 text-[#C5A059]">
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-[10px] text-stone-450 uppercase font-mono">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#C5A059]" /> {project.location.split(",")[0]}</span>
                    <span>{project.year}</span>
                  </div>
                  <h4 className="text-base font-serif text-stone-900 dark:text-stone-100 font-light mt-2 group-hover:text-[#C5A059] transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-stone-550 dark:text-stone-400 mt-1 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto" id="project-details-overlay">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-stone-950 max-w-4xl w-full rounded-2xl overflow-hidden border border-stone-250 dark:border-stone-850 shadow-2xl relative my-8"
              id="project-details-modal"
            >
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setVideoPlaying(false);
                }}
                className="absolute top-4 right-4 p-2 bg-stone-950/60 hover:bg-stone-950 text-white rounded-full transition-colors z-10"
                id="close-details-modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Image or Video Panel */}
                <div className="md:col-span-7 relative h-64 md:h-full min-h-64 bg-stone-900" id="modal-image-panel">
                  {videoPlaying && selectedProject.walkthrough3D ? (
                    <video
                      src={selectedProject.walkthrough3D}
                      autoPlay
                      controls
                      loop
                      className="w-full h-full object-cover"
                      id="walkthrough-video-player"
                    />
                  ) : (
                    <>
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {selectedProject.walkthrough3D && (
                        <button
                          onClick={() => setVideoPlaying(true)}
                          className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#C5A059]/90 hover:bg-[#C5A059] text-white flex items-center justify-center shadow-2xl cursor-pointer hover:scale-105 transition-all text-xs"
                          id="play-walkthrough-btn"
                        >
                          <Video className="w-6 h-6 animate-pulse" />
                        </button>
                      )}
                    </>
                  )}
                </div>

                {/* Information desc panel */}
                <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between" id="modal-desc-panel">
                  <div className="space-y-5">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-mono bg-amber-500/5 dark:bg-amber-500/10 py-1 px-2.5 rounded font-bold">
                        {selectedProject.category} Project
                      </span>
                      <h4 className="text-2xl font-serif text-stone-900 dark:text-stone-50 mt-3 font-light">
                        {selectedProject.title}
                      </h4>
                      <p className="text-xs text-stone-600 dark:text-stone-400 font-mono flex items-center gap-1.5 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C5A059]" /> {selectedProject.location}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 border-y border-stone-100 dark:border-stone-900 py-4 text-center font-mono">
                      <div>
                        <p className="text-[9px] text-stone-400">SCALE</p>
                        <p className="text-xs font-bold text-stone-800 dark:text-stone-250 mt-1">{selectedProject.size}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-stone-400">FINALISED</p>
                        <p className="text-xs font-bold text-stone-800 dark:text-stone-250 mt-1">{selectedProject.year}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-stone-400">DURATION</p>
                        <p className="text-xs font-bold text-stone-800 dark:text-stone-250 mt-1">{selectedProject.durationString}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-stone-550 dark:text-stone-400 leading-relaxed font-light">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block mb-2">Key Craft Achievements</span>
                      <div className="space-y-1.5" id="modal-highlights-list">
                        {selectedProject.highlights.map((hlt, i) => (
                          <div key={i} className="flex gap-2 items-start text-xs text-stone-700 dark:text-stone-300">
                            <span className="font-mono text-[#C5A059] font-semibold">0{i+1}.</span>
                            <span>{hlt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-stone-100 dark:border-stone-900 flex justify-between items-center text-[10px] text-stone-450 font-mono mt-5">
                    <span>Atelier Handcrafted Space</span>
                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        setVideoPlaying(false);
                        const element = document.getElementById("booking-container");
                        if (element) {
                           element.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="text-[#C5A059] font-bold uppercase hover:underline transition-all"
                      id="book-consultation-modal-btn"
                    >
                      Book Free Consultation
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
