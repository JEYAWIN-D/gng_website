import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EDITORIAL_EASE, Hairline, ParallaxImage, Reveal } from '@/components/MotionPrimitives';
import { MACHINERY } from '@/data/capabilitiesData';
import { COMPANY } from '@/data/siteData';
import { IMAGES } from '@/data/imageRegistry';

export const ManufacturingPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMachine = MACHINERY[activeIndex];

  return (
    <>
      <SeoHead
        title="Manufacturing & Infrastructure | GNG Cartons Private Limited"
        description="Immersive manufacturing journey covering all 12 documented corrugated packaging and converting machines."
        canonicalPath="/manufacturing"
      />

      <section className="bg-warm pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Manufacturing' }]} />
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="section-eyebrow">
                <span className="h-px w-10 bg-mocha" />
                Infrastructure &amp; Plant
              </span>
              <h1 className="mt-5 font-serif text-page-xl text-mocha-deep">
                Manufacturing Capability, Seen in Detail.
              </h1>
            </div>
            <p className="text-body-base text-graphite-light lg:col-span-4 lg:pb-2">
              All machinery listed reflects GNG Cartons&rsquo; documented company profile. No
              unverified brands, models, or speeds are claimed.
            </p>
          </div>
          <ParallaxImage
            src={IMAGES.manufacturing.overview}
            alt="Representative automated corrugated production floor"
            className="mt-14 aspect-[21/9] w-full"
            offset={36}
          />
        </div>
      </section>

      {/* Sticky Interactive Machine Storytelling */}
      <section className="flute-pattern-dark bg-mocha-deep py-24 text-warm lg:py-32">
        <div className="editorial-container">
          <Reveal>
            <span className="section-eyebrow-light">Interactive Equipment Directory</span>
            <h2 className="mt-4 font-serif text-section-lg text-white">
              12 Documented Production Machines
            </h2>
          </Reveal>
          <Hairline dark className="my-12" />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-5">
              {MACHINERY.map((m, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={m.code}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors ${
                      isActive ? 'text-white' : 'text-platinum/65 hover:text-white'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[13px] text-platinum/70">{m.code}</span>
                      <span className={`text-[18px] ${isActive ? 'font-semibold' : 'font-normal'}`}>
                        {m.name}
                      </span>
                    </div>
                    <span
                      className={`h-2 w-2 shrink-0 bg-platinum transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMachine.code}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                  className="sticky top-28 border border-white/20 bg-white/5"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-mocha-dark">
                    <img
                      src={activeMachine.image}
                      alt={activeMachine.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-8 sm:p-12">
                    <p className="font-mono text-[13px] uppercase tracking-[0.14em] text-platinum">
                      {activeMachine.code} · {activeMachine.stage}
                    </p>
                    <h3 className="mt-3 font-serif text-product-md text-white">
                      {activeMachine.name}
                    </h3>
                    <p className="mt-5 text-body-lg text-white/90">{activeMachine.role}</p>
                    <p className="mt-5 border-l-2 border-platinum/60 pl-5 text-[16.5px] leading-relaxed text-platinum/85">
                      {activeMachine.impact}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/15 pt-10 sm:flex-row sm:items-center">
            <p className="max-w-3xl text-[16px] leading-relaxed text-platinum/80">
              {COMPANY.capacityNote}
            </p>
            <Link to="/contact" className="btn-glass shrink-0">
              Schedule a Discussion
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
