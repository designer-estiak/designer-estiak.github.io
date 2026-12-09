import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { PortfolioProject } from '../../types/portfolio';
import { parseVideoEmbed, resolveAssetUrl } from '../../utils/portfolioLogic';
import { MediaFrame } from '../common/MediaFrame';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onCollaborate: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onCollaborate }: ProjectModalProps) {
  const [playVideo, setPlayVideo] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setPlayVideo(false);
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      }
      if (lightboxIndex !== null && allImages.length > 1) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % allImages.length));
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev - 1 + allImages.length) % allImages.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!project) return null;

  const videoInfo = project.videoUrl ? parseVideoEmbed(project.videoUrl) : null;
  const allImages = [
    ...(project.coverImage ? [project.coverImage] : []),
    ...project.galleryImages.filter(Boolean),
  ];

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          data-lenis-prevent
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/[0.12] bg-[#15100E] text-[#F8F4F0]"
        >
          {/* Sticky Top Modal Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#15100E]/95 px-6 py-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A69A92]">
              <span className="text-[#FF6B24]">{project.category}</span>
              {project.year && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </>
              )}
              {project.featured && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Featured</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] text-[#F8F4F0] transition-colors hover:border-[#FF6B24] hover:text-[#FF6B24]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Hero Media / Video Embed */}
            <div className="overflow-hidden border border-white/[0.08] bg-[#090807]">
              {videoInfo && playVideo ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={videoInfo.embedUrl}
                    title={`${project.title} video player`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative group">
                  <MediaFrame
                    src={project.coverImage}
                    alt={project.title}
                    title={project.title}
                    category={project.category}
                    aspectClass="aspect-[16/9]"
                    variant="project"
                  />
                  {videoInfo && (
                    <button
                      type="button"
                      onClick={() => setPlayVideo(true)}
                      aria-label={`Play ${project.title} video`}
                      className="absolute inset-0 flex items-center justify-center bg-black/45 transition-colors hover:bg-black/30"
                    >
                      <span className="inline-flex items-center gap-3 border border-[#FF6B24]/60 bg-[#090807]/90 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F4F0] transition-transform duration-200 group-hover:scale-105">
                        <Play className="h-4 w-4 fill-[#FF6B24] text-[#FF6B24]" />
                        <span>Play Video Reel</span>
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Project Info */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-8">
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F8F4F0]">
                  {project.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#A69A92]">
                  {project.description || project.summary}
                </p>
              </div>

              <div className="md:col-span-4 space-y-5 border-t border-white/[0.08] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                {project.role && (
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#A69A92]">Role</p>
                    <p className="mt-1 text-sm font-medium text-[#F8F4F0]">{project.role}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A69A92]">Discipline</p>
                  <p className="mt-1 text-sm font-medium text-[#F8F4F0]">{project.category}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCollaborate(project.title);
                  }}
                  className="w-full min-h-[44px] bg-[#FF6B24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#090807] transition-colors hover:bg-[#ff7f42] whitespace-nowrap"
                >
                  Inquire on Project
                </button>
              </div>
            </div>

            {/* Additional Gallery Frames */}
            {allImages.length > 0 && (
              <div className="border-t border-white/[0.08] pt-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A69A92]">
                    Project Gallery ({allImages.length})
                  </p>
                  <p className="text-xs text-[#A69A92]">Click any frame to open lightbox</p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {allImages.map((imgPath, idx) => (
                    <button
                      key={`${imgPath}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Open image ${idx + 1} of ${project.title} in lightbox`}
                      className="group overflow-hidden border border-white/[0.09] bg-[#090807] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
                    >
                      <MediaFrame
                        src={imgPath}
                        alt={`${project.title} frame ${idx + 1}`}
                        aspectClass="aspect-[4/3]"
                        imgClassName="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Fullscreen Image Lightbox */}
        {lightboxIndex !== null && allImages[lightboxIndex] && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(null);
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(null);
              }}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#15100E] text-[#F8F4F0] hover:border-[#FF6B24]"
            >
              <X className="h-5 w-5" />
            </button>

            {allImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex - 1 + allImages.length) % allImages.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 sm:left-8 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#15100E]/90 text-[#F8F4F0] hover:border-[#FF6B24]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % allImages.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-4 sm:right-8 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#15100E]/90 text-[#F8F4F0] hover:border-[#FF6B24]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <img
              src={resolveAssetUrl(allImages[lightboxIndex], import.meta.env.BASE_URL || './')}
              alt={`${project.title} enlarged frame ${lightboxIndex + 1}`}
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] max-w-[90vw] object-contain"
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
