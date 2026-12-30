import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EDITORIAL_EASE, Reveal } from '@/components/MotionPrimitives';
import { GALLERY_ITEMS } from '@/data/capabilitiesData';

const CATEGORIES = [
  'All',
  'Manufacturing Moments',
  'Factory Environment',
  'Corrugated Packaging',
  'Printed Cartons',
  'Premium Packaging',
  'Specialised Packaging',
  'Industrial Machinery',
  'Production Processes',
  'Quality Inspection',
  'Finished Products',
] as const;

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIdx, filtered.length]);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <>
      <SeoHead
        title="Visual Portfolio & Gallery | GNG Cartons Private Limited"
        description="Editorial photography portfolio showcasing corrugated boxes, printed cartons, rigid boxes, machinery, and packaging quality testing."
        canonicalPath="/gallery"
      />

      <section className="bg-warm pb-14 pt-32 lg:pb-16 lg:pt-40">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="section-eyebrow">
                <span className="h-px w-10 bg-mocha" />
                Editorial Portfolio
              </span>
              <h1 className="mt-5 font-serif text-page-xl text-mocha-deep">
                A Closer Look at Packaging and Production.
              </h1>
            </div>
            <p className="text-body-base text-graphite-light lg:col-span-4 lg:pb-2">
              Dedicated portfolio slots are isolated under{' '}
              <code className="font-mono text-[14px] text-mocha">/assets/images/gallery/</code> so
              exclusive photos can drop straight in independently of all other pages.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-2.5 border-y border-platinum py-5">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2.5 font-mono text-[13px] uppercase tracking-[0.08em] transition-colors ${
                    isActive
                      ? 'bg-mocha-deep text-white'
                      : 'border border-platinum bg-white text-graphite-light hover:border-mocha hover:text-mocha-deep'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
            {filtered.map((item, idx) => {
              const colSpan =
                item.aspect === 'wide'
                  ? 'lg:col-span-8'
                  : item.aspect === 'tall'
                  ? 'lg:col-span-4'
                  : 'lg:col-span-6';
              return (
                <Reveal key={item.id} delay={(idx % 3) * 0.05} className={colSpan}>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group block w-full text-left"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-warm-alt ${
                        item.aspect === 'wide'
                          ? 'aspect-[16/9]'
                          : item.aspect === 'tall'
                          ? 'aspect-[4/4.6]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-mocha-dark/75 via-transparent to-transparent p-7 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                        <span className="font-mono text-[13px] uppercase tracking-[0.12em] text-white">
                          Expand Plate
                        </span>
                        <Expand className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-platinum pb-5">
                      <div>
                        <p className="font-mono text-[13px] uppercase tracking-[0.1em] text-mocha">
                          {item.category}
                        </p>
                        <h2 className="mt-1 font-serif text-[28px] text-mocha-deep">
                          {item.title}
                        </h2>
                      </div>
                      <span className="font-mono text-[13px] text-graphite-muted">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-mocha-dark/95 p-5 text-white sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[13px] uppercase tracking-[0.14em] text-platinum/85">
                {activeItem.category} · {lightboxIdx + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="flex h-11 w-11 items-center justify-center border border-white/25 text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative my-6 flex flex-1 items-center justify-center overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                }
                aria-label="Previous image"
                className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center border border-white/30 bg-mocha-dark/70 text-white hover:bg-white hover:text-mocha-deep sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="max-h-[70vh] max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                aria-label="Next image"
                className="absolute right-0 z-10 flex h-12 w-12 items-center justify-center border border-white/30 bg-mocha-dark/70 text-white hover:bg-white hover:text-mocha-deep sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mx-auto max-w-3xl text-center">
              <h3 className="font-serif text-[32px] text-white">{activeItem.title}</h3>
              <p className="mt-2 text-[16px] text-platinum/85">{activeItem.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
