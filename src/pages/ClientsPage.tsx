import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EDITORIAL_EASE, Reveal } from '@/components/MotionPrimitives';
import { CLIENTS, type ClientReference } from '@/data/siteData';

type SectorFilter =
  | 'All'
  | 'Automobile & Engineering'
  | 'Food, Dairy & Agro'
  | 'Pharma & Healthcare'
  | 'Consumer, Apparel & Plastics';

function getSectorGroup(client: ClientReference): Exclude<SectorFilter, 'All'> {
  const s = client.sector.toLowerCase();
  if (s.includes('auto') || s.includes('engine')) return 'Automobile & Engineering';
  if (s.includes('food') || s.includes('dairy') || s.includes('agro') || s.includes('poultry')) {
    return 'Food, Dairy & Agro';
  }
  if (s.includes('pharma') || s.includes('ayurved') || s.includes('health')) {
    return 'Pharma & Healthcare';
  }
  return 'Consumer, Apparel & Plastics';
}

const FLAGSHIP_IDS = new Set([
  'titan',
  'tvs-motor',
  'veedol',
  'hatsun',
  'apex-labs',
  'medimix',
]);

const FILTERS: SectorFilter[] = [
  'All',
  'Automobile & Engineering',
  'Food, Dairy & Agro',
  'Pharma & Healthcare',
  'Consumer, Apparel & Plastics',
];

export const ClientsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<SectorFilter>('All');

  const filtered = useMemo(
    () =>
      activeFilter === 'All'
        ? CLIENTS
        : CLIENTS.filter((c) => getSectorGroup(c) === activeFilter),
    [activeFilter]
  );

  const flagship = useMemo(
    () => filtered.filter((c) => FLAGSHIP_IDS.has(c.id)),
    [filtered]
  );
  const directory = useMemo(
    () => filtered.filter((c) => !FLAGSHIP_IDS.has(c.id)),
    [filtered]
  );

  return (
    <>
      <SeoHead
        title="Our Clients | GNG Cartons Private Limited"
        description="21 industrial and commercial client references served by GNG Cartons Private Limited across automobile, pharma, dairy, food, engineering, apparel, and consumer sectors."
        canonicalPath="/clients"
      />

      {/* Rich Dark Architectural Hero */}
      <section className="cad-grid-dark relative overflow-hidden bg-[#1C1613] pb-20 pt-32 text-white lg:pb-24 lg:pt-40">
        <div className="editorial-container relative z-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Clients' }]} dark />

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="type-label flex items-center gap-3 text-[#C59B6D]">
                <span className="h-px w-10 bg-[#C59B6D]" />
                Corporate Associations // {CLIENTS.length} Organisations
              </p>
              <h1 className="type-page mt-5 text-white">
                Trusted by Industry Leaders Across India.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="type-body text-white/80">
                Long-standing manufacturing relationships spanning automotive, pharmaceutical,
                dairy, food processing, precision engineering, apparel, and industrial plastics.
              </p>
            </div>
          </div>

          {/* Sector Count Bar */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
            {[
              { count: CLIENTS.length, label: 'Total References' },
              {
                count: CLIENTS.filter((c) => getSectorGroup(c) === 'Food, Dairy & Agro').length,
                label: 'Food, Dairy & Agro',
              },
              {
                count: CLIENTS.filter((c) => getSectorGroup(c) === 'Automobile & Engineering').length,
                label: 'Auto & Engineering',
              },
              {
                count: CLIENTS.filter((c) => getSectorGroup(c) === 'Pharma & Healthcare').length,
                label: 'Pharma & Healthcare',
              },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[40px] font-semibold leading-none text-[#C59B6D]">
                  {String(stat.count).padStart(2, '0')}
                </p>
                <p className="mt-2 font-tech text-[11.5px] uppercase tracking-[0.12em] text-white/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flowing Typographic Client Ribbon */}
      <div className="overflow-hidden border-y border-[#A85D2B]/40 bg-[#A85D2B] py-4 text-white">
        <div className="gallery-scroll flex items-center gap-8 overflow-x-auto whitespace-nowrap px-6 font-display text-[15px] font-medium tracking-[0.06em] uppercase">
          {CLIENTS.map((c) => (
            <span key={c.id} className="inline-flex shrink-0 items-center gap-8">
              <span>{c.name}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/60" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <section className="bg-[#F7F4EF] pt-14">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E5DDD3] pb-6">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-[3px] px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'border border-[#E5DDD3] bg-white text-[#5A534D] hover:border-[#A85D2B] hover:text-[#1C1613]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="client-sector-tab"
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-[3px] bg-[#1C1613]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship Featured Plaques */}
      {flagship.length > 0 && (
        <section className="bg-[#F7F4EF] pb-14 pt-12">
          <div className="editorial-container">
            <p className="type-label mb-7 text-[#A85D2B]">Flagship Corporate Associations</p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {flagship.map((client, idx) => (
                <Reveal key={client.id} delay={idx * 0.05}>
                  <article className="group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[4px] border border-[#C59B6D]/30 bg-[#1C1613] p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B6D] hover:shadow-2xl">
                    {/* Subtle architectural corner marks */}
                    <span className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-[#C59B6D]/50" />
                    <span className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[#C59B6D]/50" />

                    <div className="flex items-start justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-[3px] border border-[#C59B6D]/50 bg-[#A85D2B]/15 font-display text-[22px] font-semibold tracking-wider text-[#C59B6D] transition-colors group-hover:bg-[#A85D2B] group-hover:text-white">
                        {client.monogram}
                      </span>
                      <span className="font-tech text-[11px] uppercase tracking-[0.14em] text-white/50">
                        {String(idx + 1).padStart(2, '0')} // {getSectorGroup(client).split(' ')[0]}
                      </span>
                    </div>

                    <div className="mt-10">
                      <h2 className="font-display text-[26px] font-semibold leading-tight text-white">
                        {client.name}
                      </h2>
                      {client.brandNote && (
                        <p className="mt-1.5 font-tech text-[11.5px] uppercase tracking-[0.1em] text-[#C59B6D]">
                          {client.brandNote}
                        </p>
                      )}
                      <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3.5 text-[14px] text-white/75">
                        <span>{client.sector}</span>
                        <span className="font-tech text-[11px] text-white/55">{client.location}</span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Full Partner Directory */}
      {directory.length > 0 && (
        <section className="kraft-grain bg-[#F7F4EF] pb-20 pt-6">
          <div className="editorial-container">
            <p className="type-label mb-7 text-[#5A534D]">
              Industrial &amp; Commercial Client Directory ({directory.length})
            </p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {directory.map((client, idx) => (
                <Reveal key={client.id} delay={(idx % 3) * 0.04}>
                  <article className="group flex h-full flex-col justify-between rounded-[4px] border border-[#E5DDD3] bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A85D2B] hover:shadow-lg">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] bg-[#EEE8DF] font-display text-[17px] font-bold text-[#1C1613] transition-colors group-hover:bg-[#A85D2B] group-hover:text-white">
                        {client.monogram}
                      </span>
                      <span className="rounded-[2px] bg-[#F7F4EF] px-2.5 py-1 font-tech text-[10.5px] uppercase tracking-[0.08em] text-[#5A534D]">
                        {client.location}
                      </span>
                    </div>

                    <div className="mt-7">
                      <h3 className="font-display text-[21px] font-semibold leading-snug text-[#1C1613] group-hover:text-[#A85D2B]">
                        {client.name}
                      </h3>
                      {client.brandNote && (
                        <p className="mt-1 font-tech text-[11px] uppercase tracking-[0.08em] text-[#A85D2B]">
                          {client.brandNote}
                        </p>
                      )}
                      <p className="mt-3 border-t border-[#E5DDD3] pt-3 text-[14.5px] text-[#5A534D]">
                        {client.sector}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trust Note & Conversion Band */}
      <section className="border-t border-[#E5DDD3] bg-white py-16">
        <div className="editorial-container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#A85D2B]" />
            <p className="max-w-2xl text-[15.5px] leading-relaxed text-[#5A534D]">
              All organisations shown reflect verified GNG Cartons Private Limited client
              references. Trademarked corporate logos are displayed only upon written approval;
              zero fabricated testimonials or project outcomes are published.
            </p>
          </div>
          <Link to="/contact" className="btn-copper shrink-0">
            Become a Packaging Partner
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
};
