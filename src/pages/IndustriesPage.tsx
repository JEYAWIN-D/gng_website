import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Reveal } from '@/components/MotionPrimitives';
import { INDUSTRIES } from '@/data/capabilitiesData';
import { PRODUCTS } from '@/data/productsData';

export const IndustriesPage: React.FC = () => {
  const [selected, setSelected] = useState(INDUSTRIES[0].slug);

  return (
    <>
      <SeoHead
        title="Industries We Serve | GNG Cartons Private Limited"
        description="Custom industrial packaging solutions for Automobile, Engineering, FMCG, Food Products, Pharmaceutical, Electronics, Textile, Granite, Steel, Glass, Paper, and Consumer Products."
        canonicalPath="/industries"
      />

      <section className="bg-mocha-deep pb-20 pt-32 text-warm lg:pb-28 lg:pt-40">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Industries' }]} dark />
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="section-eyebrow-light">
                <span className="h-px w-10 bg-platinum/60" />
                12 Sectors Supported
              </span>
              <h1 className="mt-5 font-serif text-page-xl text-white">
                Different Industries. Different Packaging Demands.
              </h1>
            </div>
            <p className="text-body-base text-platinum/85 lg:col-span-4 lg:pb-2">
              Tailored board grades, printing precision, and internal protective systems engineered
              for each sector&rsquo;s real transit conditions.
            </p>
          </div>

          <div className="mt-14 flex flex-wrap gap-2.5 border-t border-white/15 pt-8">
            {INDUSTRIES.map((ind) => (
              <a
                key={ind.slug}
                href={`#${ind.slug}`}
                onClick={() => setSelected(ind.slug)}
                className={`border px-4 py-2.5 font-mono text-[13px] uppercase tracking-[0.1em] transition-colors ${
                  selected === ind.slug
                    ? 'border-white bg-white text-mocha-deep'
                    : 'border-white/25 text-platinum hover:border-white hover:text-white'
                }`}
              >
                {ind.code} · {ind.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-warm py-20 lg:py-28">
        <div className="editorial-container space-y-14">
          {INDUSTRIES.map((ind, idx) => {
            const linkedProducts = PRODUCTS.filter((p) => ind.productSlugs.includes(p.slug));
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={ind.slug}>
                <article
                  id={ind.slug}
                  className="grid scroll-mt-28 grid-cols-1 overflow-hidden border border-platinum bg-white lg:grid-cols-12"
                >
                  <div
                    className={`aspect-[16/10] bg-warm-alt lg:col-span-5 lg:aspect-auto ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={ind.image}
                      alt={`${ind.name} packaging applications`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className={`flex flex-col justify-between p-8 sm:p-12 lg:col-span-7 ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-[13px] uppercase tracking-[0.14em] text-mocha">
                          Sector {ind.code}
                        </span>
                        <Link
                          to={`/contact?industry=${encodeURIComponent(ind.name)}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[13px] uppercase tracking-[0.1em] text-mocha-deep hover:text-mocha"
                        >
                          Enquire
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                      <h2 className="mt-3 font-serif text-section-lg text-mocha-deep">{ind.name}</h2>
                      <p className="mt-4 text-body-lg text-graphite-light">{ind.summary}</p>
                      <div className="mt-8 grid grid-cols-1 gap-8 border-t border-platinum pt-6 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-mocha">
                            Packaging Requirements
                          </p>
                          <ul className="mt-3 space-y-2.5 text-[15.5px] leading-relaxed text-graphite-light">
                            {ind.requirements.map((r) => (
                              <li key={r}>&mdash; {r}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-mocha">
                            Typical Applications
                          </p>
                          <ul className="mt-3 space-y-2.5 text-[15.5px] leading-relaxed text-graphite-light">
                            {ind.applications.map((a) => (
                              <li key={a}>&mdash; {a}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-platinum/70 pt-6">
                      <span className="font-mono text-[13px] uppercase tracking-[0.1em] text-graphite-muted">
                        Relevant Products:
                      </span>
                      {linkedProducts.map((lp) => (
                        <Link
                          key={lp.slug}
                          to={`/products/${lp.slug}`}
                          className="border border-platinum bg-warm px-3.5 py-2 text-[14px] text-mocha-deep transition-colors hover:border-mocha-deep hover:bg-mocha-deep hover:text-white"
                        >
                          {lp.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
};
