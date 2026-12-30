import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Gauge, ShieldCheck } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Hairline, ImageCurtain, ParallaxImage, Reveal } from '@/components/MotionPrimitives';
import { LAB_EQUIPMENT } from '@/data/capabilitiesData';
import { IMAGES } from '@/data/imageRegistry';

export const QualityPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Quality Assurance & Testing Lab | GNG Cartons Private Limited"
        description="Explore all 8 documented packaging laboratory instruments including Compression Strength Tester, Bursting Strength Tester, Moisture Meter, COBB Tester, GSM Tester, Edge Crushing Tester, Ring Crushing Tester, and calibrated weighing equipment."
        canonicalPath="/quality"
      />

      {/* Hero */}
      <section className="bg-lavender-soft pb-20 pt-32 lg:pb-28 lg:pt-40">
        <div className="editorial-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Quality Assurance' }]} />
            <span className="section-eyebrow">
              <span className="h-px w-10 bg-mocha" />
              Laboratory &amp; Verification
            </span>
            <h1 className="mt-5 font-serif text-page-xl text-mocha-deep">
              Precision You Can Measure.
            </h1>
            <p className="mt-6 text-body-lg text-graphite-light">
              Packaging quality requires more than visual inspection. Material properties and
              structural performance can be evaluated through appropriate testing methods.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ParallaxImage
              src={IMAGES.quality.hero}
              alt="Illustrative packaging quality testing laboratory"
              className="aspect-[4/3] w-full"
              offset={28}
            />
          </div>
        </div>
      </section>

      {/* Quality Philosophy / Material Evaluation / Structural Testing */}
      <section className="bg-white py-20 lg:py-28">
        <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-3">
          {[
            { num: '01', title: 'Quality Philosophy', text: 'Consistent corrugated performance begins with verifying raw paperboard inputs, bonding discipline, and finished box geometry against real handling demands.' },
            { num: '02', title: 'Material Evaluation', text: 'GSM basis weight, moisture content, and COBB water absorption reveal how paper liners will perform before a single sheet enters the corrugator.' },
            { num: '03', title: 'Structural Testing', text: 'Compression (BCT), Bursting Strength, Edge Crush (ECT), and Ring Crush (RCT) tests connect laboratory numbers directly to warehouse stacking confidence.' },
          ].map((b, idx) => (
            <Reveal key={b.num} delay={idx * 0.08}>
              <div className="border-t-2 border-mocha pt-6">
                <p className="font-mono text-[13px] text-mocha">{b.num}</p>
                <h2 className="mt-2 font-serif text-[32px] text-mocha-deep">{b.title}</h2>
                <p className="mt-3 text-[16.5px] leading-relaxed text-graphite-light">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8-Instrument Visual Gallery */}
      <section className="bg-warm py-24 lg:py-32">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <span className="section-eyebrow">Testing Equipment Gallery</span>
              <h2 className="mt-3 font-serif text-section-lg text-mocha-deep">
                Eight Core Laboratory Instruments
              </h2>
            </Reveal>
            <div className="flex items-start gap-3 border border-platinum bg-white px-5 py-4 text-[14.5px] text-graphite-light lg:max-w-md">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-mocha" />
              <span>
                No fabricated test pass percentages, certifications, or accreditation claims are
                published.
              </span>
            </div>
          </div>

          <Hairline className="my-12" />

          <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {LAB_EQUIPMENT.map((item, idx) => (
              <Reveal key={item.code} delay={(idx % 2) * 0.05}>
                <article className="flex h-full flex-col border-b border-platinum pb-9">
                  <ImageCurtain
                    src={item.image}
                    alt={item.name}
                    className="aspect-[16/9] w-full"
                  />
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[13px] uppercase tracking-[0.14em] text-mocha">
                      {item.code}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.1em] text-graphite-muted">
                      <Gauge className="h-4 w-4" />
                      {item.parameter}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-product-md text-mocha-deep">{item.name}</h3>
                  <p className="mt-3 text-[16.5px] leading-relaxed text-graphite-light">
                    <strong className="font-semibold text-graphite">Measures:</strong>{' '}
                    {item.measures}
                  </p>
                  <p className="mt-3 border-l-2 border-mocha/60 pl-4 text-[15.5px] leading-relaxed text-graphite-muted">
                    <strong className="font-medium text-mocha-deep">Why it matters:</strong>{' '}
                    {item.whyItMatters} {item.relevance}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Enquiry CTA */}
      <section className="bg-mocha-deep py-20 text-white lg:py-28">
        <div className="editorial-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="section-eyebrow-light">Specification Support</span>
            <h2 className="mt-4 font-serif text-section-lg text-white">
              Looking for Packaging That Meets Your Requirements?
            </h2>
          </div>
          <Link to="/contact" className="btn-glass shrink-0">
            Discuss Your Requirements
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
};
