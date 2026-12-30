import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Hairline, ImageCurtain, Reveal } from '@/components/MotionPrimitives';
import { SERVICES } from '@/data/capabilitiesData';
import { PRODUCTS } from '@/data/productsData';

export const ServicesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Packaging Services | GNG Cartons Private Limited, Hosur"
        description="14 packaging services including custom structural development, corrugated manufacturing, offset printing, multi-colour printing, lamination, foiling, embossing, UV coating, folder gluing, pasting, stitching, line design, automation, and turnkey execution."
        canonicalPath="/services"
      />

      <section className="bg-warm pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="section-eyebrow">
                <span className="h-px w-10 bg-mocha" />
                14 Integrated Capabilities
              </span>
              <h1 className="mt-5 font-serif text-page-xl text-mocha-deep">
                From Print to Protection. One Manufacturing Partner.
              </h1>
            </div>
            <p className="text-body-base text-graphite-light lg:col-span-4 lg:pb-2">
              Each capability features its own visual showcase, practical role explanation, and
              clear verification status.
            </p>
          </div>
          <Hairline className="mt-14" />
        </div>
      </section>

      {/* 7-Stage Manufacturing Process Flow */}
      <section className="bg-[#1C1613] py-16 text-white">
        <div className="editorial-container">
          <p className="type-label mb-8 text-[#C59B6D]">
            7-Stage Execution Workflow
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {[
              ['01', 'Requirement'],
              ['02', 'Design'],
              ['03', 'Materials'],
              ['04', 'Printing'],
              ['05', 'Processing'],
              ['06', 'Quality Testing'],
              ['07', 'Final Packing'],
            ].map(([num, label]) => (
              <div key={num} className="border-t border-white/25 pt-4">
                <p className="font-tech text-[12px] text-[#C59B6D]">{num}</p>
                <p className="mt-1.5 font-display text-[17px] font-semibold text-white">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Horizontal Highlight Strip */}
      <section className="bg-mocha-deep py-14 text-white">
        <div className="gallery-scroll editorial-container flex gap-6 overflow-x-auto pb-4">
          {SERVICES.slice(0, 6).map((svc) => (
            <a
              key={svc.slug}
              href={`#${svc.slug}`}
              className="group w-[300px] shrink-0 border-t border-white/25 pt-5 transition-colors hover:border-white"
            >
              <p className="font-mono text-[13px] text-platinum/75">{svc.code}</p>
              <p className="mt-2 font-serif text-[26px] leading-tight text-white group-hover:text-platinum">
                {svc.name}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Alternating Image-Led Service Spreads */}
      <section className="bg-white pb-24">
        <div className="editorial-container divide-y divide-platinum">
          {SERVICES.map((svc, idx) => {
            const isEven = idx % 2 === 0;
            const relatedProducts = PRODUCTS.filter((p) =>
              svc.relatedProductSlugs.includes(p.slug)
            );
            return (
              <article
                id={svc.slug}
                key={svc.slug}
                className="grid scroll-mt-28 grid-cols-1 items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24"
              >
                <div className={`lg:col-span-6 ${isEven ? '' : 'lg:order-2'}`}>
                  <ImageCurtain
                    src={svc.image}
                    alt={svc.name}
                    className="aspect-[16/10] w-full"
                  />
                </div>
                <div className={`lg:col-span-6 ${isEven ? '' : 'lg:order-1'}`}>
                  <Reveal>
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-mono text-[14px] text-mocha">{svc.code}</span>
                      <span className="font-mono text-[13px] uppercase tracking-[0.1em] text-graphite-muted">
                        {svc.category}
                      </span>
                      {svc.verification === 'verified' ? (
                        <span className="inline-flex items-center gap-1.5 border border-mocha/30 bg-warm px-3 py-1 font-mono text-[12px] uppercase tracking-[0.08em] text-mocha-deep">
                          <CheckCircle2 className="h-3.5 w-3.5 text-mocha" />
                          Documented
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 border border-platinum bg-lavender-soft px-3 py-1 font-mono text-[12px] uppercase tracking-[0.08em] text-graphite">
                          <Clock className="h-3.5 w-3.5 text-graphite-light" />
                          Scope Confirmed
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-serif text-section-lg text-mocha-deep">{svc.name}</h2>
                    <p className="mt-4 text-body-lg text-graphite-light">{svc.summary}</p>
                    <p className="mt-5 border-l-2 border-mocha pl-5 text-[16.5px] leading-relaxed text-graphite">
                      {svc.howItSupports}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {svc.applications.map((app) => (
                        <span
                          key={app}
                          className="border border-platinum bg-warm px-3.5 py-2 text-[14.5px] text-graphite"
                        >
                          {app}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <Link
                        to={`/contact?service=${encodeURIComponent(svc.name)}`}
                        className="btn-primary"
                      >
                        Discuss This Service
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      {relatedProducts.length > 0 && (
                        <div className="flex flex-wrap items-center gap-3 text-[15px] text-graphite-muted">
                          <span>Related:</span>
                          {relatedProducts.slice(0, 2).map((rp) => (
                            <Link
                              key={rp.slug}
                              to={`/products/${rp.slug}`}
                              className="text-mocha-deep underline decoration-platinum underline-offset-4 hover:decoration-mocha"
                            >
                              {rp.shortLabel}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
};
