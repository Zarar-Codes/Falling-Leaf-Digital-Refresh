import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

type RegionFilter = 'All Locations' | 'Northern Beaches' | 'Northern Suburbs' | 'Eastern Suburbs';

const REGION_FILTERS: RegionFilter[] = [
  'All Locations',
  'Northern Beaches',
  'Northern Suburbs',
  'Eastern Suburbs',
];

interface PortfolioSectionProps {
  onEnquireProject: (location: string) => void;
}

export function PortfolioSection({ onEnquireProject }: PortfolioSectionProps) {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('All Locations');
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const featuredProject = PROJECTS.find((p) => p.featured) || PROJECTS[0];

  const filteredProjects =
    selectedRegion === 'All Locations'
      ? PROJECTS
      : PROJECTS.filter((project) => project.region === selectedRegion);

  const openProjectModal = (project: ProjectCaseStudy) => {
    setActiveProject(project);
    setGalleryIndex(0);
  };

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      } else if (e.key === 'ArrowRight') {
        setGalleryIndex((prev) => (prev + 1) % activeProject.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setGalleryIndex(
          (prev) => (prev - 1 + activeProject.gallery.length) % activeProject.gallery.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <>
      {/* SECTION 04 — FEATURED PROJECT */}
      <section className="py-20 sm:py-28 bg-[#253C32] text-[#F2F0E8]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#F2F0E8]/15">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#AAB5A0]">
                Featured Project Study · {featuredProject.region}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] text-white">
                {featuredProject.location}
              </h2>
            </div>
            <p className="max-w-lg text-sm sm:text-base text-[#F2F0E8]/80 leading-relaxed">
              {featuredProject.overview}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <motion.button
              type="button"
              onClick={() => openProjectModal(featuredProject)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="group relative lg:col-span-8 text-left overflow-hidden bg-[#1B2C24] cursor-pointer focus-visible:outline-[#F2F0E8]"
            >
              <div className="aspect-[16/10] lg:h-full w-full overflow-hidden">
                <ResilientImage
                  src={featuredProject.heroImage}
                  alt={featuredProject.heroAlt}
                  fallbackTitle={featuredProject.location}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B2C24]/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#D8CEBD]">
                    {featuredProject.location} · {featuredProject.region} · {featuredProject.sector}
                  </p>
                  <p className="mt-1.5 font-heading text-base sm:text-lg font-medium text-white">
                    Terraced sandstone retaining, poolside coping and coastal planting
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2F0E8] shrink-0 whitespace-nowrap group-hover:translate-x-1 transition-transform">
                  Explore Project
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </motion.button>

            <div className="lg:col-span-4 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
                {featuredProject.gallery.slice(1, 3).map((item) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => openProjectModal(featuredProject)}
                    className="group overflow-hidden bg-[#1B2C24] text-left cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        fallbackTitle={featuredProject.location}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-[#F2F0E8]/15 flex flex-col gap-4">
                <ul className="space-y-2 text-xs sm:text-sm text-[#F2F0E8]/80">
                  {featuredProject.visibleElements.slice(0, 3).map((el) => (
                    <li key={el} className="leading-relaxed">
                      — {el}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openProjectModal(featuredProject)}
                  className="inline-flex items-center justify-between px-5 py-3.5 bg-[#F2F0E8] text-[#253C32] text-xs font-medium tracking-wide hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Explore the Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — PROJECT PORTFOLIO / CASE STUDIES */}
      <section id="projects" className="py-24 sm:py-32 bg-[#F2F0E8]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#D8CEBD]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider text-[#69785B]">
                Selected Portfolio Locations
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#292D29]">
                Spaces shaped around{' '}
                <span className="italic text-[#253C32]">architecture and site.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#525852] leading-relaxed">
                Explore six verified Falling Leaf Landscapes project locations across Sydney’s Northern Beaches, Northern Suburbs and Eastern Suburbs. Select any location to view its structured visual study and service scope.
              </p>
            </div>

            {/* Interactive Region Filter Bar */}
            <div
              className="flex flex-wrap items-center gap-1.5 bg-[#E8E4D8] p-1 self-start lg:self-end"
              role="group"
              aria-label="Filter projects by Sydney region"
            >
              {REGION_FILTERS.map((region) => {
                const isActive = selectedRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#253C32] text-[#F2F0E8]'
                        : 'text-[#525852] hover:text-[#292D29]'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric Editorial Portfolio Layout */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-y-16">
            {filteredProjects.map((project, idx) => {
              // Vary spans when showing all projects so it reads like an editorial monograph
              const isAll = selectedRegion === 'All Locations';
              let spanClass = 'md:col-span-6';
              let aspectClass = 'aspect-[4/3]';

              if (isAll) {
                if (idx === 0) {
                  spanClass = 'md:col-span-12';
                  aspectClass = 'aspect-[16/9] lg:aspect-[21/10]';
                } else if (idx === 1) {
                  spanClass = 'md:col-span-7';
                  aspectClass = 'aspect-[4/3]';
                } else if (idx === 2) {
                  spanClass = 'md:col-span-5 md:mt-12';
                  aspectClass = 'aspect-[4/3] md:aspect-[4/4.2]';
                } else if (idx === 3) {
                  spanClass = 'md:col-span-4';
                  aspectClass = 'aspect-[4/3]';
                } else if (idx === 4) {
                  spanClass = 'md:col-span-4 md:mt-8';
                  aspectClass = 'aspect-[4/3]';
                } else {
                  spanClass = 'md:col-span-4';
                  aspectClass = 'aspect-[4/3]';
                }
              }

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col ${spanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => openProjectModal(project)}
                    className="text-left cursor-pointer focus-visible:outline-[#253C32]"
                  >
                    <div className={`w-full overflow-hidden bg-[#E5E0D3] ${aspectClass}`}>
                      <ResilientImage
                        src={project.heroImage}
                        alt={project.heroAlt}
                        fallbackTitle={project.location}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="pt-5 flex items-baseline justify-between gap-4 border-b border-[#D8CEBD] pb-4">
                      <div>
                        <p className="text-xs text-[#69785B] font-medium">
                          {project.region} · {project.sector}
                        </p>
                        <h3 className="mt-1 font-heading text-xl sm:text-2xl font-medium text-[#292D29] group-hover:text-[#253C32] transition-colors">
                          {project.location}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#253C32] whitespace-nowrap shrink-0">
                        View Study
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[#525852] leading-relaxed max-w-2xl">
                      {project.overview}
                    </p>
                  </button>
                </motion.article>
              );
            })}
          </div>

          <p className="mt-14 pt-6 border-t border-[#D8CEBD] text-xs text-[#525852] leading-relaxed max-w-3xl">
            Portfolio note: The six locations above reflect verified residential portfolio areas listed by Falling Leaf Landscapes. Illustrative architectural photography is displayed in this redesign concept; original project archives and private specifications are shared directly upon consultation.
          </p>
        </div>
      </section>

      {/* ACCESSIBLE CASE STUDY MODAL */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#1B2C24]/80 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#F2F0E8] text-[#292D29] border border-[#D8CEBD] max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F2F0E8] border-b border-[#D8CEBD]">
              <div>
                <p className="text-xs text-[#69785B] font-medium">
                  {activeProject.region} · {activeProject.sector} · Case Study
                </p>
                <h3
                  id="project-modal-title"
                  className="font-serif text-2xl sm:text-3xl text-[#292D29]"
                >
                  {activeProject.location}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project study"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#D8CEBD] text-[#292D29] hover:bg-[#253C32] hover:text-[#F2F0E8] hover:border-[#253C32] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Gallery Viewer */}
            <div className="relative bg-[#1B2C24]">
              <div className="aspect-[16/9] max-h-[52vh] w-full overflow-hidden">
                <ResilientImage
                  src={activeProject.gallery[galleryIndex].src}
                  alt={activeProject.gallery[galleryIndex].alt}
                  fallbackTitle={activeProject.location}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>

              {activeProject.gallery.length > 1 && (
                <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-3 bg-[#1B2C24] text-[#F2F0E8]">
                  <p className="text-xs sm:text-sm text-[#D8CEBD]">
                    {activeProject.gallery[galleryIndex].caption}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-[#AAB5A0] tabular-nums mr-1">
                      {galleryIndex + 1} / {activeProject.gallery.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex(
                          (prev) =>
                            (prev - 1 + activeProject.gallery.length) %
                            activeProject.gallery.length,
                        )
                      }
                      aria-label="Previous project photograph"
                      className="w-9 h-9 inline-flex items-center justify-center border border-[#F2F0E8]/25 hover:bg-[#F2F0E8] hover:text-[#253C32] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex((prev) => (prev + 1) % activeProject.gallery.length)
                      }
                      aria-label="Next project photograph"
                      className="w-9 h-9 inline-flex items-center justify-center border border-[#F2F0E8]/25 hover:bg-[#F2F0E8] hover:text-[#253C32] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Structured Factual Case Study Details */}
            <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h4 className="font-heading text-xs font-semibold tracking-wider text-[#69785B]">
                    Project Overview
                  </h4>
                  <p className="mt-2.5 text-sm sm:text-base text-[#292D29] leading-relaxed">
                    {activeProject.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-heading text-xs font-semibold tracking-wider text-[#69785B]">
                    Visible Landscape & Construction Elements
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#525852]">
                    {activeProject.visibleElements.map((item) => (
                      <li key={item} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#D8CEBD]">
                  <h4 className="font-heading text-xs font-semibold tracking-wider text-[#69785B]">
                    Archival Context
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#525852] leading-relaxed">
                    {activeProject.contextNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:pl-6 lg:border-l border-[#D8CEBD]">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#69785B]">Location</p>
                    <p className="mt-1 font-heading text-base font-medium text-[#292D29]">
                      {activeProject.location}, {activeProject.region}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#69785B]">Relevant Service Scope</p>
                    <p className="mt-1 text-sm text-[#292D29]">
                      {activeProject.serviceStages.join(' · ')}
                    </p>
                  </div>

                  {activeProject.gallery.length > 1 && (
                    <div>
                      <p className="text-xs font-medium text-[#69785B] mb-2.5">Project Gallery</p>
                      <div className="grid grid-cols-3 gap-2">
                        {activeProject.gallery.map((img, i) => (
                          <button
                            key={img.src}
                            type="button"
                            onClick={() => setGalleryIndex(i)}
                            className={`aspect-[4/3] overflow-hidden border-2 transition-colors cursor-pointer ${
                              i === galleryIndex ? 'border-[#253C32]' : 'border-transparent opacity-70 hover:opacity-100'
                            }`}
                          >
                            <ResilientImage
                              src={img.src}
                              alt={img.alt}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const loc = activeProject.location;
                    setActiveProject(null);
                    onEnquireProject(loc);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#253C32] text-[#F2F0E8] text-xs font-medium tracking-wide hover:bg-[#1B2C24] transition-colors cursor-pointer"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
