import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import {
  DrawnUnderline,
  EDITORIAL_EASE,
  Hairline,
  ImageCurtain,
  ParallaxImage,
  Reveal,
} from '@/components/MotionPrimitives';
import { PlyXRayInspector } from '@/components/PlyXRayInspector';
import { LazyCorrugatedBox3DInspector } from '@/components/three/Lazy3DWrapper';
import { PackagingSelectionGuide } from '@/components/PackagingSelectionGuide';
import { COMPANY } from '@/config/company';
import { AEO_FAQS, CLIENTS } from '@/data/siteData';
import { PRODUCT_CATEGORIES } from '@/data/productsData';
import { INDUSTRIES, LAB_EQUIPMENT, MACHINERY } from '@/data/capabilitiesData';
import { IMAGES } from '@/data/imageRegistry';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const introImg1Ref = useRef<HTMLDivElement>(null);
  const introImg2Ref = useRef<HTMLDivElement>(null);
  const introImg3Ref = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      // Extended cinematic hero scroll choreography (scrub: 1.2 for silky inertia)
      if (heroRef.current && heroTitleRef.current) {
        gsap.to(heroTitleRef.current, {
          scale: 0.89,
          y: -42,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      }
      if (heroRef.current && heroBgRef.current) {
        gsap.fromTo(
          heroBgRef.current,
          { scale: 1, y: 0 },
          {
            scale: 1.14,
            y: 80,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }

      // Two-scroll synchronized image reveal sequence for Company Intro
      if (introRef.current && introImg1Ref.current && introImg2Ref.current && introImg3Ref.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 88%',
            end: 'bottom 25%',
            scrub: 1.15,
          },
        });
        tl.fromTo(
          introImg1Ref.current,
          { y: 40, scale: 1.04 },
          { y: 0, scale: 1, ease: 'power1.out', duration: 0.45 },
          0
        )
          .fromTo(
            introImg2Ref.current,
            { y: 72, scale: 1.05 },
            { y: 0, scale: 1, ease: 'power1.out', duration: 0.5 },
            0.2
          )
          .fromTo(
            introImg3Ref.current,
            { y: 104, scale: 1.06 },
            { y: 0, scale: 1, ease: 'power1.out', duration: 0.55 },
            0.38
          );
      }
    });

    return () => mm.revert();
  }, []);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: AEO_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <SeoHead
        title="GNG Cartons Private Limited | Industrial Packaging & Printing Manufacturer, Hosur"
        description="GNG Cartons Private Limited manufactures corrugated boxes, printed duplex cartons, E-flute boards, rigid boxes, and industrial packaging solutions in Hosur, Tamil Nadu."
        canonicalPath="/"
        jsonLd={faqJsonLd}
      />

      {/* SECTION 1: HERO (EXTENDED SCROLL DISTANCE + STICKY CINEMATIC FRAME) */}
      <section
        ref={heroRef}
        className="relative bg-[#1C1613] text-white lg:min-h-[135svh]"
      >
        <div className="relative flex min-h-[96svh] flex-col justify-end overflow-hidden lg:sticky lg:top-0 lg:h-[100svh]">
          <div className="absolute inset-0">
            <img
              ref={heroBgRef}
              src={IMAGES.home.hero}
              alt="Representative automated corrugated cardboard manufacturing line"
              className="block h-full w-full object-cover object-center opacity-65 will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1613] via-[#1C1613]/55 to-[#1C1613]/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1C1613]/85 via-transparent to-transparent" />
          </div>

          <div className="editorial-container relative z-10 pb-14 pt-32 lg:pb-20">
            <p className="type-label mb-5 flex items-center gap-3 text-[#C59B6D]">
              <span className="h-px w-10 bg-[#C59B6D]" />
              01 // Hosur, Tamil Nadu · Industrial Packaging &amp; Printing
            </p>

            <h1 ref={heroTitleRef} className="type-hero origin-bottom-left text-white will-change-transform">
              Packaging the Possibilities
              <span className="block text-[#C59B6D]">
                of <DrawnUnderline className="text-white">Industry.</DrawnUnderline>
              </span>
            </h1>

            <div className="mt-9 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <p className="type-body-lg max-w-2xl text-white/90 lg:col-span-6">
                Precision-engineered corrugated cartons, printed duplex boxes, rigid presentation
                packaging, and protective foam solutions for businesses that move the world.
              </p>
              <div className="flex flex-wrap gap-3.5 lg:col-span-6 lg:justify-end">
                <Link to="/products" className="btn-copper">
                  Explore Our Capabilities
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-outline-light">
                  Discuss a Project
                </Link>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5 font-tech text-[12px] uppercase tracking-[0.12em] text-white/75">
              <span>{COMPANY.name}</span>
              <span className="hidden sm:inline">&ldquo;{COMPANY.tagline}&rdquo;</span>
              <span>CIN: {COMPANY.cin}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRO (SYNCHRONIZED TWO-SCROLL IMAGE TIMELINE) */}
      <section ref={introRef} className="kraft-grain bg-[#F7F4EF] py-24 lg:py-36">
        <div className="editorial-container grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="type-label flex items-center gap-3 text-[#A85D2B]">
                <span className="h-px w-8 bg-[#A85D2B]" />
                02 // Company Profile
              </p>
              <h2 className="type-section mt-4 text-[#1C1613]">
                Built on Experience. Designed for Industry.
              </h2>
              <p className="type-body-lg mt-6 text-[#5A534D]">
                GNG CARTONS PRIVATE LIMITED is a printing and packaging manufacturer based in Hosur,
                Tamil Nadu, focused on corrugated packaging, printed cartons, and specialised
                solutions for industrial and commercial requirements.
              </p>
              <p className="type-body mt-4 text-[#5A534D]">{COMPANY.historyNote}</p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#E5DDD3] pt-6">
                <div>
                  <p className="type-label text-[#5A534D]">Incorporated</p>
                  <p className="mt-1 font-display text-[36px] font-bold leading-none text-[#1C1613]">
                    2017
                  </p>
                  <p className="mt-1 text-[14px] text-[#5A534D]">26 Dec 2017 · ROC Coimbatore</p>
                </div>
                <div>
                  <p className="type-label text-[#5A534D]">Location</p>
                  <p className="mt-1 font-display text-[36px] font-bold leading-none text-[#1C1613]">
                    Hosur
                  </p>
                  <p className="mt-1 text-[14px] text-[#5A534D]">Krishnagiri Dt., Tamil Nadu</p>
                </div>
              </div>

              <Link to="/about" className="link-copper mt-8">
                Read full company profile
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-12 gap-5 lg:col-span-7">
            <div ref={introImg1Ref} className="col-span-12 will-change-transform">
              <ImageCurtain
                src={IMAGES.home.introFactory}
                alt="Illustrative architectural exterior of an industrial packaging facility"
                priority
                className="aspect-[16/9] w-full rounded-[4px] border border-[#E5DDD3]"
              />
            </div>
            <div ref={introImg2Ref} className="col-span-7 will-change-transform">
              <ImageCurtain
                src={IMAGES.home.introPackaging}
                alt="Stacked multi-wall kraft corrugated cartons"
                className="aspect-[4/3] w-full rounded-[4px] border border-[#E5DDD3]"
              />
            </div>
            <div ref={introImg3Ref} className="col-span-5 will-change-transform">
              <ImageCurtain
                src={IMAGES.home.introDetail}
                alt="Macro detail of corrugated flute arches"
                className="aspect-[4/3] w-full rounded-[4px] border border-[#E5DDD3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HORIZONTAL PRODUCT DIVISIONS */}
      <section className="overflow-hidden border-y border-[#E5DDD3] bg-[#EEE8DF] py-20 lg:py-24">
        <div className="editorial-container flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="type-label flex items-center gap-3 text-[#A85D2B]">
              <span className="h-px w-8 bg-[#A85D2B]" />
              03 // Product Universe
            </p>
            <h2 className="type-section mt-4 text-[#1C1613]">
              Every Product Has a Packaging Requirement.
            </h2>
          </div>
          <Link to="/products" className="btn-dark">
            Explore All 23 Products
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="gallery-scroll editorial-container mt-12 flex gap-6 overflow-x-auto pb-6">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              className="group flex w-[84vw] max-w-[440px] shrink-0 flex-col overflow-hidden rounded-[4px] border border-[#E5DDD3] bg-white transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEE8DF]">
                <img
                  src={cat.heroImage}
                  alt={cat.name}
                  className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-[2px] bg-[#1C1613]/90 px-3 py-1 font-tech text-[11px] uppercase tracking-[0.1em] text-[#C59B6D]">
                  Division {cat.code}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="type-card text-[#1C1613] group-hover:text-[#A85D2B]">
                    {cat.name}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A534D]">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#E5DDD3] pt-4 text-[14.5px] font-semibold text-[#1C1613]">
                  <span>Explore division</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A85D2B]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE 3D WEBGL + CAD PLY X-RAY INSPECTOR */}
      <section className="cad-grid-light bg-[#F7F4EF] py-20 lg:py-28">
        <div className="editorial-container space-y-10">
          <div className="max-w-3xl">
            <p className="type-label text-[#A85D2B]">04 // Material Engineering</p>
            <h2 className="type-section mt-3 text-[#1C1613]">
              Understanding Corrugated Board Anatomy.
            </h2>
          </div>
          <LazyCorrugatedBox3DInspector />
          <PlyXRayInspector />
        </div>
      </section>

      {/* SECTION 5: MANUFACTURING PREVIEW */}
      <section className="cad-grid-dark bg-[#1C1613] py-20 text-white lg:py-28">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="type-label text-[#C59B6D]">05 // Manufacturing &amp; Infrastructure</p>
              <h2 className="type-section mt-3 text-white">
                Where Materials Become Possibilities.
              </h2>
            </div>
            <Link to="/manufacturing" className="btn-outline-light">
              View All 12 Machines
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 space-y-16">
            {MACHINERY.slice(0, 3).map((machine, idx) => (
              <div
                key={machine.code}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <ImageCurtain
                    src={machine.image}
                    alt={machine.name}
                    className="aspect-[16/9] w-full rounded-[4px] border border-white/15"
                  />
                </div>
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="type-label text-[#C59B6D]">
                    {machine.code} // {machine.stage}
                  </p>
                  <h3 className="type-product mt-3 text-white">{machine.name}</h3>
                  <p className="type-body mt-4 text-white/85">{machine.role}</p>
                  <p className="mt-4 border-l-2 border-[#A85D2B] pl-4 text-[15px] text-white/75">
                    {machine.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: QUALITY TEASER */}
      <section className="bg-white py-20 lg:py-28">
        <div className="editorial-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ParallaxImage
              src={IMAGES.home.qualityLead}
              alt="Illustrative packaging quality testing laboratory"
              className="aspect-[4/3] w-full rounded-[4px] border border-[#E5DDD3]"
              offset={20}
            />
          </div>
          <div className="lg:col-span-6">
            <p className="type-label text-[#A85D2B]">06 // Quality Assurance</p>
            <h2 className="type-section mt-3 text-[#1C1613]">Precision You Can Measure.</h2>
            <p className="type-body-lg mt-5 text-[#5A534D]">
              Documented laboratory testing equipment evaluates raw paperboard properties and
              finished carton strength — assessing compression, burst resistance, edge crush, ring
              crush, moisture content, water absorption, and GSM basis weight.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#E5DDD3] pt-6">
              {LAB_EQUIPMENT.slice(0, 4).map((eq) => (
                <div key={eq.code} className="border-b border-[#E5DDD3] pb-3">
                  <p className="font-tech text-[11px] text-[#A85D2B]">{eq.code}</p>
                  <p className="mt-1 font-display text-[16px] font-semibold text-[#1C1613]">
                    {eq.name}
                  </p>
                </div>
              ))}
            </div>
            <Link to="/quality" className="link-copper mt-8">
              Explore all 8 testing instruments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: INTERACTIVE SELECTION GUIDE */}
      <section className="bg-[#EEE8DF] py-20 lg:py-28">
        <div className="editorial-container">
          <PackagingSelectionGuide />
        </div>
      </section>

      {/* SECTION 8: INDUSTRIES */}
      <section className="bg-[#F7F4EF] py-20 lg:py-28">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="type-label text-[#A85D2B]">07 // Sectors Served</p>
              <h2 className="type-section mt-3 text-[#1C1613]">
                Supporting the Industries That Keep Business Moving.
              </h2>
            </div>
            <Link to="/industries" className="link-copper">
              View all 12 industries
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.slice(0, 6).map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries#${ind.slug}`}
                className="group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden rounded-[4px] bg-[#1C1613] p-7 text-white"
              >
                <img
                  src={ind.image}
                  alt={`${ind.name} packaging`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1613]/90 via-[#1C1613]/45 to-transparent" />
                <div className="relative z-10">
                  <span className="font-tech text-[12px] text-[#C59B6D]">{ind.code}</span>
                  <h3 className="type-card mt-1 text-white">{ind.name}</h3>
                  <p className="mt-1.5 line-clamp-2 text-[14.5px] text-white/85">{ind.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: RICH CLIENTS SHOWCASE */}
      <section className="cad-grid-dark bg-[#1C1613] py-20 text-white lg:py-28">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="type-label flex items-center gap-3 text-[#C59B6D]">
                <span className="h-px w-8 bg-[#C59B6D]" />
                08 // {CLIENTS.length} Corporate References
              </p>
              <h2 className="type-section mt-3 text-white">
                Trusted by Industry Leaders.
              </h2>
            </div>
            <Link to="/clients" className="btn-outline-light">
              Explore All {CLIENTS.length} Clients
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 6 Featured Flagship Plaques */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.slice(0, 6).map((c) => (
              <div
                key={c.id}
                className="group relative flex flex-col justify-between rounded-[4px] border border-white/15 bg-white/5 p-7 transition-all duration-300 hover:border-[#C59B6D] hover:bg-white/10"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-[3px] border border-[#C59B6D]/50 bg-[#A85D2B]/20 font-display text-[18px] font-bold text-[#C59B6D]">
                    {c.monogram}
                  </span>
                  <span className="font-tech text-[11px] uppercase tracking-[0.1em] text-white/50">
                    {c.location}
                  </span>
                </div>
                <div className="mt-8">
                  <p className="font-display text-[22px] font-semibold leading-snug text-white">
                    {c.name}
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#C59B6D]">{c.sector}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Compact Flowing Ticker of Additional Partners */}
          <div className="mt-10 flex flex-wrap gap-2.5 border-t border-white/15 pt-8">
            {CLIENTS.slice(6).map((c) => (
              <Link
                key={c.id}
                to="/clients"
                className="rounded-[3px] border border-white/15 bg-white/5 px-4 py-2 text-[13.5px] font-medium text-white/85 transition-colors hover:border-[#C59B6D] hover:text-white"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: AEO FAQ */}
      <section className="bg-[#F7F4EF] py-20 lg:py-28">
        <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="type-label text-[#A85D2B]">Knowledge Hub</p>
            <h2 className="type-section mt-3 text-[#1C1613]">Frequently Asked Questions.</h2>
            <p className="type-body mt-4 text-[#5A534D]">
              Practical B2B guidance covering corrugated construction, printing, testing, and
              specification selection.
            </p>
          </div>
          <div className="divide-y divide-[#E5DDD3] border-y border-[#E5DDD3] lg:col-span-8">
            {AEO_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-[18px] font-semibold text-[#1C1613] sm:text-[20px]">
                      {faq.question}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[#E5DDD3] bg-white text-[#1C1613]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-[15.5px] leading-relaxed text-[#5A534D]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
