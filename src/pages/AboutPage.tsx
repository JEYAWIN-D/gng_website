import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Factory, ShieldCheck } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Hairline, ImageCurtain, ParallaxImage, Reveal } from '@/components/MotionPrimitives';
import { PlyXRayInspector } from '@/components/PlyXRayInspector';
import { COMPANY } from '@/config/company';
import { IMAGES } from '@/data/imageRegistry';

const PHILOSOPHY = [
  { code: '01', title: 'Material Selection', desc: 'Matching kraft liners, duplex boards, and flute geometries directly to load weight and moisture exposure.', image: IMAGES.about.philosophyMaterial },
  { code: '02', title: 'Precision Manufacturing', desc: 'Automatic corrugation and converting lines maintaining repeatable dimensional accuracy.', image: IMAGES.about.philosophyManufacturing },
  { code: '03', title: 'Print & Finishing Craft', desc: 'Clean multi-colour offset printing, lamination, UV drip-off, embossing, and metallic foiling.', image: IMAGES.about.philosophyPrinting },
  { code: '04', title: 'Finished Packaging', desc: 'Reliable stacking strength and crisp brand presentation delivered straight to your line.', image: IMAGES.about.philosophyFinished },
];

const EXPERTISE = [
  { title: 'Corrugated Board Engineering', desc: '3-ply, 5-ply, 7-ply, E-flute, and laminated shipping containers.', image: IMAGES.products.corrugated3Ply },
  { title: 'Offset & Retail Print', desc: 'Duplex boxes, printed E-flute mailers, carry bags, and catalogues.', image: IMAGES.products.printedDuplex },
  { title: 'Protective Interiors', desc: 'Pasted rigid partition trays, EPE/XLPE/PU foams, and air bubble cushioning.', image: IMAGES.products.bulkCartons },
];

export const AboutPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="About Us | GNG Cartons Private Limited, Hosur"
        description="Learn about GNG Cartons Private Limited — legal identity, business history, manufacturing philosophy, and packaging infrastructure in Hosur, Tamil Nadu."
        canonicalPath="/about"
      />

      {/* Section 1: Company Identity Hero */}
      <section className="bg-warm pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="section-eyebrow">
                <span className="h-px w-10 bg-mocha" />
                Corporate Profile
              </span>
              <h1 className="mt-5 font-serif text-page-xl text-mocha-deep">
                An Established Perspective on Packaging.
              </h1>
            </div>
            <p className="text-body-lg text-graphite-light lg:col-span-4 lg:pb-2">
              {COMPANY.positioning} Rooted in the Hosur industrial corridor of Tamil Nadu.
            </p>
          </div>
          <ParallaxImage
            src={IMAGES.about.hero}
            alt="Illustrative architectural exterior of an industrial packaging plant in Hosur"
            className="mt-14 aspect-[21/9] w-full"
            offset={36}
          />
        </div>
      </section>

      {/* Section 2: Who We Are (Asymmetric Two-Image Composition) */}
      <section className="border-t border-platinum bg-white py-24 lg:py-32">
        <div className="editorial-container grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="grid grid-cols-12 gap-5 lg:col-span-7">
            <div className="col-span-12">
              <ImageCurtain
                src={IMAGES.about.whoPrimary}
                alt="Corrugated cardboard production line"
                className="aspect-[16/10] w-full"
              />
            </div>
            <div className="col-span-8 col-start-5 -mt-16 border-8 border-white shadow-xl">
              <ImageCurtain
                src={IMAGES.about.whoSecondary}
                alt="Printed duplex retail cartons"
                className="aspect-[16/10] w-full"
                delay={0.15}
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <span className="section-eyebrow">Who We Are</span>
              <h2 className="mt-4 font-serif text-section-lg text-mocha-deep">
                Practical engineering paired with reliable print execution.
              </h2>
              <p className="mt-6 text-body-lg text-graphite-light">
                GNG CARTONS PRIVATE LIMITED operates as a printing and packaging manufacturer
                supplying corrugated boxes, printed duplex cartons, rigid presentation boxes, and
                protective materials to industrial and commercial buyers.
              </p>
              <p className="mt-5 font-serif text-[28px] italic text-mocha">
                &ldquo;{COMPANY.tagline}&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Our Journey Timeline */}
      <section className="bg-warm-alt py-24 lg:py-32">
        <div className="editorial-container">
          <Reveal className="max-w-3xl">
            <span className="section-eyebrow">Our Journey</span>
            <h2 className="mt-4 font-serif text-section-lg text-mocha-deep">
              Separating operational heritage from legal incorporation.
            </h2>
          </Reveal>
          <Hairline className="my-12" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {[
              { year: '2002', tag: 'Profile Reference', title: 'Industry Origins', text: 'The supplied company profile references over two decades of printing and packaging experience beginning in 2002. Confirm historical operating records before statutory citation.' },
              { year: '2017', tag: '26 December 2017', title: 'Legal Incorporation', text: `Incorporated as ${COMPANY.name} under ROC Coimbatore, Tamil Nadu (CIN: ${COMPANY.cin}).` },
              { year: 'Today', tag: 'Hosur, Tamil Nadu', title: 'Multi-Sector Supply', text: 'Supporting automotive, engineering, FMCG, food, textile, and consumer brands across South India.' },
            ].map((item, idx) => (
              <Reveal key={item.year} delay={idx * 0.08}>
                <div className="border-t-2 border-mocha pt-7">
                  <p className="font-serif text-[56px] leading-none text-mocha-deep">{item.year}</p>
                  <p className="mt-2 font-mono text-[13px] uppercase tracking-[0.12em] text-mocha">
                    {item.tag}
                  </p>
                  <h3 className="mt-4 font-serif text-[30px] text-mocha-deep">{item.title}</h3>
                  <p className="mt-3 text-[16.5px] leading-relaxed text-graphite-light">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Manufacturing Philosophy (4 Image Panels) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="editorial-container">
          <Reveal>
            <span className="section-eyebrow">Manufacturing Philosophy</span>
            <h2 className="mt-4 font-serif text-section-lg text-mocha-deep">
              Four Pillars of Dependable Packaging
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY.map((p, idx) => (
              <Reveal key={p.code} delay={idx * 0.06}>
                <div className="group flex h-full flex-col border-b border-platinum pb-7">
                  <div className="aspect-[4/3] overflow-hidden bg-warm-alt">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-5 font-mono text-[13px] text-mocha">{p.code}</p>
                  <h3 className="mt-2 font-serif text-[28px] leading-tight text-mocha-deep">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-graphite-light">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Image-led Expertise */}
      <section className="bg-warm py-24 lg:py-32">
        <div className="editorial-container">
          <Reveal>
            <span className="section-eyebrow">Our Expertise</span>
            <h2 className="mt-4 font-serif text-section-lg text-mocha-deep">
              Integrated Print &amp; Structural Capabilities
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {EXPERTISE.map((ex, idx) => (
              <Reveal key={ex.title} delay={idx * 0.08}>
                <div className="relative flex aspect-[4/4.3] flex-col justify-end overflow-hidden bg-mocha-dark p-9 text-white">
                  <img
                    src={ex.image}
                    alt={ex.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mocha-dark/90 via-mocha-dark/35 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="font-serif text-[32px] leading-tight text-white">{ex.title}</h3>
                    <p className="mt-3 text-[16px] text-white/85">{ex.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging Knowledge Hub */}
      <section className="bg-[#F7F4EF] py-20 lg:py-24">
        <div className="editorial-container">
          <div className="mb-10 max-w-3xl">
            <p className="type-label text-[#A85D2B]">Packaging Knowledge Hub</p>
            <h2 className="type-section mt-3 text-[#1C1613]">
              Understanding Packaging Materials
            </h2>
            <p className="type-body-lg mt-3 text-[#5A534D]">
              Explore how single-wall 3-ply, double-wall 5-ply, triple-wall 7-ply, and fine E-flute
              structures compare in industrial and retail environments.
            </p>
          </div>
          <PlyXRayInspector />
        </div>
      </section>

      {/* Legal Registry & Dual Addresses */}
      <section className="bg-mocha-deep py-24 text-warm lg:py-32">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="section-eyebrow-light">Corporate Registry</span>
              <h2 className="mt-4 font-serif text-section-lg text-white">
                Legal Entity Transparency.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-platinum/85">
                {COMPANY.capacityNote}
              </p>
            </div>
            <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-8">
              {[
                ['Legal Company Name', COMPANY.name],
                ['CIN', COMPANY.cin],
                ['Date of Incorporation', COMPANY.incorporationDate],
                ['ROC', COMPANY.roc],
                ['Status', COMPANY.status],
                ['GSTIN', COMPANY.gstin],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-12 sm:items-center">
                  <span className="font-mono text-[13px] uppercase tracking-[0.1em] text-platinum/70 sm:col-span-5">
                    {k}
                  </span>
                  <span className="text-[18px] font-medium text-white sm:col-span-7">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-white/20 bg-white/5 p-9">
              <div className="flex items-center gap-3 text-platinum">
                <Building2 className="h-5 w-5" />
                <span className="font-mono text-[13px] uppercase tracking-[0.14em]">
                  Registered Office
                </span>
              </div>
              <p className="mt-4 text-[17px] leading-relaxed text-white">
                {COMPANY.registeredOffice.full}
              </p>
            </div>
            <div className="border border-white/20 bg-white/5 p-9">
              <div className="flex items-center gap-3 text-platinum">
                <Factory className="h-5 w-5" />
                <span className="font-mono text-[13px] uppercase tracking-[0.14em]">
                  Manufacturing Location
                </span>
              </div>
              <p className="mt-4 text-[17px] leading-relaxed text-white">
                {COMPANY.manufacturingUnit.full}
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-platinum/70">
                {COMPANY.manufacturingUnit.note}
              </p>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-10">
            <div className="flex items-center gap-3 text-[16px] text-platinum/85">
              <ShieldCheck className="h-5 w-5 text-platinum" />
              <span>No unverified financial figures, directors, or certifications are published.</span>
            </div>
            <Link to="/contact" className="btn-glass">
              Contact Our Team
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
