import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Hairline, Reveal } from '@/components/MotionPrimitives';
import { CLIENTS } from '@/data/siteData';

export const ClientsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Our Clients | GNG Cartons Private Limited"
        description="Approved customer references listed in the GNG Cartons Private Limited company profile across industrial, FMCG, food, textile, and engineering sectors."
        canonicalPath="/clients"
      />

      <section className="bg-warm pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Clients' }]} />
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="section-eyebrow">
                <span className="h-px w-10 bg-mocha" />
                Industry References
              </span>
              <h1 className="mt-5 font-serif text-page-xl text-mocha-deep">
                Relationships Built Through Industry.
              </h1>
            </div>
            <p className="text-body-base text-graphite-light lg:col-span-4 lg:pb-2">
              All organisations shown appear in the supplied GNG Cartons company profile. Zero
              fabricated testimonials or case studies are published.
            </p>
          </div>
          <Hairline className="mt-14" />
        </div>
      </section>

      <section className="bg-white pb-24 pt-6">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-px border border-platinum bg-platinum md:grid-cols-2 lg:grid-cols-4">
            {CLIENTS.map((client, idx) => (
              <Reveal key={client.id} delay={idx * 0.04}>
                <div className="flex h-full min-h-[280px] flex-col justify-between bg-white p-9 transition-colors hover:bg-warm">
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center border border-platinum font-serif text-[24px] text-mocha-deep">
                      {client.monogram}
                    </span>
                    <span className="font-mono text-[13px] text-graphite-muted">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-12">
                    <h2 className="font-serif text-[28px] leading-snug text-mocha-deep">
                      {client.name}
                    </h2>
                    {client.brandNote && (
                      <p className="mt-1.5 font-mono text-[13px] uppercase tracking-[0.1em] text-mocha">
                        {client.brandNote}
                      </p>
                    )}
                    <p className="mt-3 text-[15.5px] text-graphite-light">{client.sector}</p>
                    <p className="mt-1 text-[14.5px] text-graphite-muted">{client.location}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-platinum bg-warm-alt p-9 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-mocha" />
              <p className="max-w-3xl text-[16px] leading-relaxed text-graphite-light">
                Trademarked client logos remain withheld pending formal written approval. Official
                logo files can be enabled cleanly once permissions are on file.
              </p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">
              Start an Enquiry
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
