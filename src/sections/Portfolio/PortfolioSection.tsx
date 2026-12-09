import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GalleryItem, PortfolioProject, ProjectCategory } from '../../types/portfolio';
import { filterAndSortProjects, parseVideoEmbed, resolveAssetUrl } from '../../utils/portfolioLogic';
import { BlurText } from '../../components/animations/BlurText';
import { MediaFrame } from '../../components/common/MediaFrame';
import { ProjectModal } from '../../components/portfolio/ProjectModal';

interface PortfolioSectionProps {
  projects: PortfolioProject[];
  gallery: GalleryItem[];
  onCollaborate: (subject?: string) => void;
}

const CATEGORIES: Array<'All Works' | ProjectCategory> = [
  'All Works',
  'Cinematography',
  'Photography',
  'Graphic Design',
];

export function PortfolioSection({
  projects,
  gallery,
  onCollaborate,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All Works' | ProjectCategory>('All Works');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [galleryLightbox, setGalleryLightbox] = useState<GalleryItem | null>(null);

  const visibleProjects = useMemo(
    () => filterAndSortProjects(projects, activeCategory, false),
    [projects, activeCategory]
  );

  const visibleGallery = useMemo(
    () =>
      [...gallery]
        .filter((g) => g.published)
        .filter((g) => (activeCategory === 'All Works' ? true : g.category === activeCategory))
        .sort((a, b) => a.order - b.order),
    [gallery, activeCategory]
  );

  return (
    <section
      id="portfolio"
      className="relative border-t border-white/[0.08] bg-[#15100E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B24]">
              Selected Works
            </p>
            <BlurText
              text="Portfolio & Visual Stories"
              as="h2"
              className="mt-3 text-balance font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F8F4F0]"
            />
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-2 border border-white/[0.09] bg-[#090807] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FF6B24] text-[#090807] font-semibold'
                      : 'text-[#A69A92] hover:text-[#F8F4F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-12 border border-white/[0.08] bg-[#090807] p-12 text-center">
            <p className="text-base text-[#A69A92]">
              No published works in {activeCategory} yet.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const isFeaturedWide =
                  activeCategory === 'All Works' && project.featured && index === 0;
                const hasVideo = Boolean(project.videoUrl && parseVideoEmbed(project.videoUrl));

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`group flex flex-col border border-white/[0.09] bg-[#1B1411] transition-colors duration-300 hover:border-[#FF6B24]/45 ${
                      isFeaturedWide ? 'md:col-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View details for ${project.title}`}
                      className="flex h-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
                    >
                      <div className="relative w-full overflow-hidden border-b border-white/[0.08]">
                        <MediaFrame
                          src={project.coverImage}
                          alt={project.title}
                          category={project.category}
                          aspectClass={isFeaturedWide ? 'aspect-[21/9]' : 'aspect-[16/10]'}
                          variant="project"
                          imgClassName="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />

                        {/* Subtle hover overlay */}
                        <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#F8F4F0]">
                            <span className="text-[#FF6B24]">{project.category}</span>
                            {project.featured && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>Featured</span>
                              </>
                            )}
                          </div>
                          <span className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#090807]/85 text-[#F8F4F0] transition-colors group-hover:border-[#FF6B24] group-hover:text-[#FF6B24]">
                            {hasVideo ? (
                              <Play className="h-3.5 w-3.5 fill-current" />
                            ) : (
                              <ArrowUpRight className="h-4 w-4" />
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between gap-4 text-xs text-[#A69A92]">
                            <span>{project.role || project.category}</span>
                            {project.year && <span>{project.year}</span>}
                          </div>
                          <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#F8F4F0] transition-colors group-hover:text-[#FF6B24]">
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#A69A92] line-clamp-2">
                            {project.summary}
                          </p>
                        </div>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Optional Curated Stills Gallery (when gallery items exist in JSON) */}
        {visibleGallery.length > 0 && (
          <div className="mt-16 border-t border-white/[0.08] pt-12">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF6B24]">
                Visual Gallery
              </h3>
              <span className="text-xs text-[#A69A92] tabular-nums">
                {visibleGallery.length} Frames
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {visibleGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGalleryLightbox(item)}
                  aria-label={`Open gallery frame ${item.title}`}
                  className="group overflow-hidden border border-white/[0.09] bg-[#090807] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
                >
                  <MediaFrame
                    src={item.imageUrl}
                    alt={item.title}
                    title={item.title}
                    category={item.category}
                    aspectClass="aspect-square"
                    imgClassName="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Project Details & Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCollaborate={(title) => onCollaborate(`Project inquiry inspired by "${title}"`)}
      />

      {/* Standalone Gallery Lightbox */}
      {galleryLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={galleryLightbox.title}
          onClick={() => setGalleryLightbox(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-6"
        >
          <img
            src={resolveAssetUrl(galleryLightbox.imageUrl, import.meta.env.BASE_URL || './')}
            alt={galleryLightbox.title}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] max-w-[90vw] object-contain"
          />
          <div className="mt-4 text-center">
            <p className="text-sm font-medium text-[#F8F4F0]">{galleryLightbox.title}</p>
            {galleryLightbox.caption && (
              <p className="mt-1 text-xs text-[#A69A92]">{galleryLightbox.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
