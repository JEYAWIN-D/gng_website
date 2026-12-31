import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Factory,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EDITORIAL_EASE, ImageCurtain, Reveal } from '@/components/MotionPrimitives';
import {
  CLIENT_CATEGORIES,
  CLIENT_PROFILES,
  type ClientCategory,
  type ClientProfile,
} from '@/data/clientsData';
import { INDUSTRIES } from '@/data/capabilitiesData';
import { useEnquiryTray } from '@/context/EnquiryTrayContext';

const STRENGTHS = [
  {
    icon: Factory,
    num: '01',
    title: 'In-House Corrugation & Printing',
    desc: 'Automatic 5-ply and E-flute board plants paired with multi-colour offset, lead-edge printing, and lamination lines.',
  },
  {
    icon: Layers,
    num: '02',
    title: 'Custom Structural Packaging',
    desc: 'Tailored 3-ply, 5-ply, 7-ply, duplex, rigid board, partition trays, and technical foam inserts matched to your load.',
  },
  {
    icon: ShieldCheck,
    num: '03',
    title: 'Laboratory Material Testing',
    desc: 'Eight documented testing instruments assessing compression, burst, edge crush, ring crush, COBB, moisture, and GSM.',
  },
  {
    icon: Award,
    num: '04',
    title: 'Turnkey Supply Dependability',
    desc: 'Coordinated execution of packaging contracts from structural development and printing through bundling and dispatch.',
  },
];

export const ClientsPage: React.FC = () => {
  const { openQuickEnquiry } = useEnquiryTray();
  const [activeCategory, setActiveCategory] = useState<'All' | ClientCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState<ClientProfile | null>(null);

  const filteredClients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLIENT_PROFILES.filter((client) => {
      const matchCat = activeCategory === 'All' || client.category === activeCategory;
      const matchSearch =
        !q ||
        client.name.toLowerCase().includes(q) ||
        client.sector.toLowerCase().includes(q) ||
        client.category.toLowerCase().includes(q) ||
        client.location.toLowerCase().includes(q) ||
        (client.brandNote?.toLowerCase().includes(q) ?? false);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const featuredClients =
    activeCategory === 'All' && !searchQuery.trim()
      ? filteredClients.filter((c) => c.featured)
      : [];
  const directoryClients =
    featuredClients.length > 0
      ? filteredClients.filter((c) => !c.featured)
      : filteredClients;

  useEffect(() => {
    if (!selectedClient) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedClient(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedClient]);

  const renderBrandLockup = (client: ClientProfile, light = false) => {
    if (client.logoUrl) {
      return (
        <img
          src={client.logoUrl}
          alt={`${client.name} official logo`}
          className="h-9 max-w-[160px] object-contain"
        />
      );
    }
    return (
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-bold tracking-[0.04em] ${
            light ? 'text-white' : 'text-[#1C1613]'
          }`}
        >
          {client.name
            .replace(/ Private Limited| Pvt\.? Ltd\.?| Company Ltd\.?| Ltd\.?| Co\. \(India\) Ltd\.?/gi, '')
            .trim()}
        </span>
        {client.brandNote && (
          <span
            className={`mt-1 font-tech text-[10px] uppercase tracking-[0.12em] ${
              light ? 'text-[#C59B6D]' : 'text-[#A85D2B]'
            }`}
          >
            {client.brandNote}
          </span>
        )}
      </div>
    );
  };

  return (
    <>
      <SeoHead
        title="Our Clients & Industry Partnerships | GNG Cartons Private Limited"
        description="Explore the 21 corporate client references across automotive, pharmaceuticals, food, dairy, apparel, and industrial manufacturing served by GNG Cartons Private Limited."
        canonicalPath="/clients"
      />

      {/* 1. PREMIUM EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-[#1C1613] pb-16 pt-32 text-white lg:pb-24 lg:pt-40">
        <div className="absolute inset-0">
          <img
            src="/assets/images/home/hero-facility.jpg"
            alt="Industrial packaging manufacturing operations"
            className="block h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1613] via-[#1C1613]/75 to-[#1C1613]/70" />
        </div>

        <div className="editorial-container relative z-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Clients' }]} dark />

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="type-label flex items-center gap-3 text-[#C59B6D]">
                <span className="h-px w-10 bg-[#C59B6D]" />
                Our Client Partnerships
              </p>
              <h1 className="type-hero mt-5 text-white">
                TRUSTED BY{' '}
                <span className="text-[#C59B6D]">INDUSTRY LEADERS.</span>
              </h1>
            </div>
            <p className="type-body-lg text-white/85 lg:col-span-4 lg:pb-2">
              Building lasting business relationships through reliable packaging solutions,
              manufacturing excellence, and a commitment to quality.
            </p>
          </div>

          {/* Verified-Only Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/20 pt-9 lg:grid-cols-4">
            {[
              { value: String(CLIENT_PROFILES.length), label: 'Listed Client References' },
              { value: String(CLIENT_CATEGORIES.length), label: 'Core Industry Groups' },
              { value: '12', label: 'Sectors Supported' },
              { value: '2017', label: 'Corporate Entity Inc.' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[36px] font-bold leading-none text-white sm:text-[46px]">
                  {stat.value}
                </p>
                <p className="mt-2 font-tech text-[11px] uppercase tracking-[0.12em] text-[#C59B6D]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FILTER & SEARCH BAR */}
      <section className="sticky top-[64px] z-30 border-b border-[#E5DDD3] bg-[#F7F4EF] shadow-sm">
        <div className="editorial-container flex flex-col justify-between gap-4 py-4 xl:flex-row xl:items-center">
          <div
            className="gallery-scroll flex items-center gap-2 overflow-x-auto pb-1 xl:pb-0"
            role="tablist"
            aria-label="Filter clients by industry"
          >
            {(['All', ...CLIENT_CATEGORIES] as const).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative shrink-0 rounded-[3px] px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'border border-[#E5DDD3] bg-white text-[#5A534D] hover:border-[#A85D2B] hover:text-[#1C1613]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="clients-filter-pill"
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-[3px] bg-[#1C1613]"
                    />
                  )}
                  <span className="relative z-10">{cat === 'All' ? 'All Clients' : cat}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full shrink-0 xl:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A534D]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company or sector..."
              aria-label="Search clients"
              className="w-full rounded-[3px] border border-[#E5DDD3] bg-white py-2.5 pl-9 pr-9 text-[14.5px] text-[#1C1613] focus:border-[#A85D2B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A534D]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3. FEATURED FLAGSHIP SHOWCASE (ALTERNATING EDITORIAL SPREADS) */}
      {featuredClients.length > 0 && (
        <section className="kraft-grain bg-[#F7F4EF] py-20 lg:py-24">
          <div className="editorial-container">
            <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E5DDD3] pb-6 md:flex-row md:items-end">
              <div>
                <p className="type-label text-[#A85D2B]">Featured Highlights</p>
                <h2 className="type-section mt-2 text-[#1C1613]">
                  Key Industrial Associations
                </h2>
              </div>
              <p className="max-w-md text-[14.5px] text-[#5A534D]">
                Click any client card to inspect full sector context. Official logo assets replace
                wordmarks once written client permissions are filed.
              </p>
            </div>

            <div className="space-y-10">
              {featuredClients.map((client, idx) => {
                const reversed = idx % 2 === 1;
                return (
                  <Reveal key={client.id} delay={idx * 0.05}>
                    <article
                      onClick={() => setSelectedClient(client)}
                      className="group grid cursor-pointer grid-cols-1 overflow-hidden rounded-[4px] border border-[#E5DDD3] bg-white transition-all duration-300 hover:border-[#A85D2B]/60 hover:shadow-xl lg:grid-cols-12"
                    >
                      <div
                        className={`relative aspect-[16/10] overflow-hidden bg-[#EEE8DF] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] ${
                          reversed ? 'lg:order-2' : ''
                        }`}
                      >
                        <img
                          src={client.image}
                          alt={`${client.name} — ${client.sector}`}
                          loading="lazy"
                          className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute left-5 top-5 rounded-[2px] bg-[#1C1613]/85 px-3 py-1.5 font-tech text-[11px] uppercase tracking-[0.12em] text-[#C59B6D]">
                          #{client.seq} · {client.category}
                        </div>
                      </div>

                      <div
                        className={`flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:p-12 ${
                          reversed ? 'lg:order-1' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD3] pb-5">
                            {renderBrandLockup(client)}
                            <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A85D2B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>

                          <h3 className="type-product mt-6 text-[#1C1613] group-hover:text-[#A85D2B]">
                            {client.name}
                          </h3>
                          <p className="mt-2 inline-flex items-center gap-1.5 font-tech text-[12px] uppercase tracking-[0.08em] text-[#5A534D]">
                            <MapPin className="h-3.5 w-3.5 text-[#A85D2B]" />
                            {client.location} · {client.sector}
                          </p>
                          <p className="mt-5 text-[15.5px] leading-relaxed text-[#5A534D]">
                            {client.description}
                          </p>
                        </div>

                        <div className="mt-8 border-t border-[#E5DDD3] pt-5">
                          <p className="font-tech text-[10.5px] uppercase tracking-[0.12em] text-[#A85D2B]">
                            Packaging Relevance
                          </p>
                          <p className="mt-1.5 text-[14px] text-[#1C1613]">
                            {client.packagingContext}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. FULL CLIENT PORTFOLIO GRID */}
      <section className="bg-white py-20 lg:py-24">
        <div className="editorial-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="type-label text-[#A85D2B]">Complete Client Directory</p>
              <h2 className="type-section mt-2 text-[#1C1613]">
                {activeCategory === 'All' && !searchQuery.trim()
                  ? 'More Corporate References'
                  : `Showing ${filteredClients.length} ${
                      filteredClients.length === 1 ? 'Client' : 'Clients'
                    }`}
              </h2>
            </div>
          </div>

          {filteredClients.length === 0 ? (
            <div className="rounded-[4px] border border-[#E5DDD3] bg-[#F7F4EF] p-12 text-center">
              <p className="type-card text-[#1C1613]">No matching clients found.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="btn-dark mt-6"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {directoryClients.map((client, idx) => {
                const isWide = idx % 7 === 0 && activeCategory === 'All' && !searchQuery.trim();
                return (
                  <Reveal
                    key={client.id}
                    delay={(idx % 3) * 0.04}
                    className={isWide ? 'lg:col-span-2' : ''}
                  >
                    <article
                      onClick={() => setSelectedClient(client)}
                      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[4px] border border-[#E5DDD3] bg-white transition-all duration-300 hover:border-[#A85D2B]/60 hover:shadow-lg"
                    >
                      {/* Top section: Brand lockup + Sequence */}
                      <div className="flex items-center justify-between gap-3 border-b border-[#E5DDD3] bg-[#F7F4EF] px-5 py-4">
                        <div className="min-w-0">{renderBrandLockup(client)}</div>
                        <span className="shrink-0 font-tech text-[11px] font-medium text-[#A85D2B]">
                          #{client.seq}
                        </span>
                      </div>

                      {/* Middle section: Relevant industry photo */}
                      <div
                        className={`relative w-full overflow-hidden bg-[#EEE8DF] ${
                          isWide ? 'aspect-[21/9]' : 'aspect-[16/10]'
                        }`}
                      >
                        <img
                          src={client.image}
                          alt={`${client.name} — ${client.sector}`}
                          loading="lazy"
                          className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute bottom-3 left-3 rounded-[2px] bg-[#1C1613]/85 px-2.5 py-1 font-tech text-[10px] uppercase tracking-[0.1em] text-white">
                          {client.category}
                        </span>
                      </div>

                      {/* Bottom section: Details */}
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="type-card text-[#1C1613] group-hover:text-[#A85D2B]">
                            {client.name}
                          </h3>
                          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13.5px] text-[#5A534D]">
                            <MapPin className="h-3.5 w-3.5 text-[#A85D2B]" />
                            {client.location} · {client.sector}
                          </p>
                          <p className="mt-3 text-[14.5px] leading-relaxed text-[#5A534D]">
                            {client.description}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[#E5DDD3] pt-4 text-[13.5px] font-semibold text-[#1C1613]">
                          <span className="group-hover:text-[#A85D2B]">Explore profile</span>
                          <ArrowUpRight className="h-4 w-4 text-[#A85D2B]" />
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* Transparent Logo Note */}
          <div className="mt-12 flex items-start gap-4 rounded-[4px] border border-[#E5DDD3] bg-[#F7F4EF] p-6">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#A85D2B]" />
            <p className="text-[14px] leading-relaxed text-[#5A534D]">
              All 21 names reflect the supplied GNG Cartons Private Limited company profile PDF
              and updated client sheet. Trademarked official PNG/SVG/WebP logo files are displayed
              only upon written client authorization — dropping approved files into{' '}
              <code className="font-tech text-[12.5px] text-[#1C1613]">public/assets/logos/</code>{' '}
              and setting <code className="font-tech text-[12.5px] text-[#1C1613]">logoUrl</code>{' '}
              in <code className="font-tech text-[12.5px] text-[#1C1613]">clientsData.ts</code>{' '}
              renders them automatically.
            </p>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE BAND */}
      <section className="border-t border-[#E5DDD3] bg-[#EEE8DF] py-20 lg:py-24">
        <div className="editorial-container">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="type-label text-[#A85D2B]">Cross-Sector Presence</p>
              <h2 className="type-section mt-2 text-[#1C1613]">Industries We Serve</h2>
            </div>
            <Link to="/industries" className="link-copper">
              Explore all 12 industries
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.slice(0, 4).map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries#${ind.slug}`}
                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[4px] bg-[#1C1613] p-6 text-white"
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1613]/90 via-[#1C1613]/40 to-transparent" />
                <div className="relative z-10">
                  <span className="font-tech text-[11px] text-[#C59B6D]">{ind.code}</span>
                  <h3 className="type-card mt-1 text-white">{ind.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY LEADING COMPANIES CHOOSE US */}
      <section className="bg-white py-20 lg:py-24">
        <div className="editorial-container">
          <div className="max-w-3xl">
            <p className="type-label text-[#A85D2B]">Documented Strengths</p>
            <h2 className="type-section mt-2 text-[#1C1613]">
              Why Industrial Teams Partner With GNG Cartons
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.num}
                  className="rounded-[4px] border border-[#E5DDD3] bg-[#F7F4EF] p-7"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-[#A85D2B]" />
                    <span className="font-tech text-[12px] text-[#5A534D]">{s.num}</span>
                  </div>
                  <h3 className="type-card mt-5 text-[#1C1613]">{s.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#5A534D]">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. PARTNERSHIP CTA */}
      <section className="bg-[#1C1613] py-20 text-white lg:py-24">
        <div className="editorial-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="type-label text-[#C59B6D]">Work With Us</p>
            <h2 className="type-page mt-3 text-white">
              LET&rsquo;S BUILD A STRONGER PACKAGING PARTNERSHIP.
            </h2>
            <p className="type-body-lg mt-4 text-white/80">
              Looking for dependable carton manufacturing and packaging solutions for your
              business? Let&rsquo;s discuss your requirements.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => openQuickEnquiry('Corporate Packaging Partnership', 'industry')}
              className="btn-copper"
            >
              Discuss Your Requirements
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link to="/contact" className="btn-outline-light">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* CLIENT DETAIL MODAL */}
      <AnimatePresence>
        {selectedClient && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedClient(null)}
              className="fixed inset-0 z-[80] bg-[#1C1613]/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedClient.name}
              className="fixed left-1/2 top-1/2 z-[85] max-h-[90vh] w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[4px] border border-[#E5DDD3] bg-[#F7F4EF] shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full bg-[#1C1613]">
                <img
                  src={selectedClient.image}
                  alt={selectedClient.name}
                  className="block h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedClient(null)}
                  aria-label="Close client profile"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#1C1613]/85 text-white hover:bg-[#A85D2B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#A85D2B]">
                    #{selectedClient.seq} · {selectedClient.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-[#5A534D]">
                    <MapPin className="h-3.5 w-3.5 text-[#A85D2B]" />
                    {selectedClient.location}
                  </span>
                </div>

                <h3 className="type-section mt-3 text-[#1C1613]">{selectedClient.name}</h3>
                {selectedClient.brandNote && (
                  <p className="mt-1 font-tech text-[12px] uppercase tracking-[0.1em] text-[#A85D2B]">
                    {selectedClient.brandNote}
                  </p>
                )}

                <p className="mt-5 text-[15.5px] leading-relaxed text-[#5A534D]">
                  {selectedClient.description}
                </p>

                <div className="mt-6 rounded-[3px] border border-[#E5DDD3] bg-white p-5">
                  <p className="flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.12em] text-[#A85D2B]">
                    <CheckCircle2 className="h-4 w-4" />
                    Industry Packaging Context
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#1C1613]">
                    {selectedClient.packagingContext}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const cat = selectedClient.category;
                      setSelectedClient(null);
                      openQuickEnquiry(`${cat} Packaging`, 'industry');
                    }}
                    className="btn-copper flex-1"
                  >
                    Enquire for {selectedClient.category}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedClient(null)}
                    className="btn-outline-dark"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
