import React, { useState, useEffect } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { GALLERY_PROJECTS, GALLERY_CATEGORIES } from '../data/siteData';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeCategory);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
  };
  const goNext = () => {
    setLightboxIndex((prev) => (prev === filtered.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filtered.length]);

  const currentProject = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="projects" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-block rounded-full bg-[#E8F5FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              Our Projects
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              Recent AC &amp; HVAC Work Gallery
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore our residential installations, precision condenser repairs, deep foam-jet
              cleanings, and commercial HVAC projects. Click any photo to inspect closely.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#0B1F3A] text-white shadow-sm'
                      : 'border border-[#E2E9F1] bg-[#F4F7FA] text-slate-600 hover:border-[#0EA5E9]/40 hover:text-[#0B1F3A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => openLightbox(index)}
              className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#E2E9F1] bg-[#0B1F3A] text-left shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/90 via-[#061428]/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

              <span className="absolute left-4 top-4 rounded-full bg-[#0EA5E9]/90 px-3 py-1 text-xs font-bold text-white shadow-sm backdrop-blur-xs">
                {project.category}
              </span>

              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-lg font-bold text-white">{project.title}</h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-sky-200">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                  {project.location}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {currentProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061428]/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={currentProject.title}
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous project"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#0EA5E9] sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next project"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#0EA5E9] sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="animate-modal-in w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B1F3A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={currentProject.image}
                alt={currentProject.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#0EA5E9]/20 px-3 py-0.5 text-xs font-bold text-[#38BDF8]">
                    {currentProject.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                    {currentProject.location}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {currentProject.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{currentProject.description}</p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-slate-400">
                {lightboxIndex + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
