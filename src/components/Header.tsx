import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, PackageCheck, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { COMPANY } from '@/config/company';
import { NAV_ITEMS } from '@/data/siteData';
import { PRODUCT_CATEGORIES, PRODUCTS } from '@/data/productsData';
import { SERVICES } from '@/data/capabilitiesData';
import { useEnquiryTray } from '@/context/EnquiryTrayContext';
import { EDITORIAL_EASE } from './MotionPrimitives';

/**
 * Every route whose top hero section uses a dark Espresso background (#1C1613).
 * Prevents dark-text-on-dark-background bugs completely!
 */
const DARK_TOP_ROUTES = ['/', '/industries', '/clients'];

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const { items, openTray } = useEnquiryTray();
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'products' | 'services' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkTop = DARK_TOP_ROUTES.includes(pathname);
  const darkSurface = isDarkTop && !scrolled && !activeDropdown;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        onMouseLeave={() => setActiveDropdown(null)}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled || activeDropdown
            ? 'border-b border-[#E5DDD3] bg-[#F7F4EF] shadow-sm'
            : darkSurface
            ? 'border-b border-white/15 bg-[#1C1613]/85 backdrop-blur-md'
            : 'border-b border-[#E5DDD3] bg-[#F7F4EF]'
        }`}
      >
        <div
          className={`editorial-container flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'h-[64px]' : 'h-[82px]'
          }`}
        >
          {/* Brand Lockup */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="GNG Cartons Private Limited — Home"
          >
            <BrandMark
              className="h-9 w-9 shrink-0"
              strokeColor={darkSurface ? '#F7F4EF' : '#1C1613'}
              accentColor={darkSurface ? '#C59B6D' : '#A85D2B'}
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-[15px] font-bold tracking-[0.08em] ${
                  darkSurface ? 'text-[#F7F4EF]' : 'text-[#1C1613]'
                }`}
              >
                GNG CARTONS
              </span>
              <span
                className={`mt-1 font-tech text-[10px] uppercase tracking-[0.16em] ${
                  darkSurface ? 'text-[#C59B6D]' : 'text-[#5A534D]'
                }`}
              >
                Private Limited
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — all 10 links guaranteed visible & crisp >= 1024px */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex lg:items-center lg:gap-3 xl:gap-5 2xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);

              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() =>
                    setActiveDropdown(item.hasDropdown ? item.hasDropdown : null)
                  }
                >
                  <Link
                    to={item.to}
                    aria-expanded={item.hasDropdown ? activeDropdown === item.hasDropdown : undefined}
                    className={`relative flex items-center gap-1 whitespace-nowrap py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors xl:text-[13.5px] 2xl:text-[14px] ${
                      darkSurface
                        ? isActive
                          ? 'text-white'
                          : 'text-[#F7F4EF]/85 hover:text-white'
                        : isActive
                        ? 'font-semibold text-[#1C1613]'
                        : 'text-[#5A534D] hover:text-[#1C1613]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-200 ${
                          activeDropdown === item.hasDropdown ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-copper"
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A85D2B]"
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right Controls: Enquiry Tray + Quick Enquire + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={openTray}
              aria-label={`Open Enquiry Tray with ${items.length} items`}
              className={`relative inline-flex h-10 items-center gap-2 rounded-[3px] border px-3 text-[13px] font-semibold transition-colors ${
                darkSurface
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-[#E5DDD3] bg-white text-[#1C1613] hover:border-[#A85D2B]'
              }`}
            >
              <PackageCheck className="h-4 w-4 text-[#A85D2B]" />
              <span className="hidden sm:inline">Tray</span>
              {items.length > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#A85D2B] px-1 font-tech text-[11px] text-white">
                  {items.length}
                </span>
              )}
            </button>

            <Link
              to="/contact"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-[3px] bg-[#A85D2B] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#8F4D22] sm:inline-flex"
            >
              Enquire
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-[3px] border lg:hidden ${
                darkSurface
                  ? 'border-white/30 text-white hover:bg-white/10'
                  : 'border-[#E5DDD3] bg-white text-[#1C1613]'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Products Mega Dropdown */}
        <AnimatePresence>
          {activeDropdown === 'products' && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="hidden border-t border-[#E5DDD3] bg-[#F7F4EF] shadow-2xl lg:block"
            >
              <div className="editorial-container grid grid-cols-12 gap-8 py-10">
                <div className="col-span-3 flex flex-col justify-between border-r border-[#E5DDD3] pr-6">
                  <div>
                    <p className="type-label text-[#A85D2B]">Product Universe</p>
                    <h3 className="mt-3 font-display text-[24px] font-semibold leading-tight text-[#1C1613]">
                      Engineered packaging across 4 divisions.
                    </h3>
                    <p className="mt-3 text-[14px] text-[#5A534D]">
                      Compare ply structures, inspect board anatomy, or add items to your RFQ Tray.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-col gap-2">
                    <Link to="/products" className="link-copper w-fit">
                      Product Finder
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link to="/products#comparison" className="link-copper w-fit">
                      Comparison Matrix
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="col-span-9 grid grid-cols-4 gap-6">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <div key={cat.slug} className="space-y-3">
                      <Link
                        to={`/products?category=${cat.slug}`}
                        className="group flex items-center gap-2.5 border-b border-[#E5DDD3] pb-2"
                      >
                        <img
                          src={cat.heroImage}
                          alt={cat.name}
                          className="h-8 w-8 rounded-[2px] object-cover"
                        />
                        <span className="font-display text-[14px] font-semibold text-[#1C1613] group-hover:text-[#A85D2B]">
                          {cat.shortName}
                        </span>
                      </Link>
                      <ul className="space-y-2">
                        {PRODUCTS.filter((p) => p.category === cat.slug)
                          .slice(0, 4)
                          .map((prod) => (
                            <li key={prod.slug}>
                              <Link
                                to={`/products/${prod.slug}`}
                                className="block text-[13.5px] text-[#5A534D] hover:text-[#A85D2B]"
                              >
                                {prod.name}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Services Mega Dropdown */}
        <AnimatePresence>
          {activeDropdown === 'services' && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="hidden border-t border-[#E5DDD3] bg-[#F7F4EF] shadow-2xl lg:block"
            >
              <div className="editorial-container grid grid-cols-12 gap-8 py-10">
                <div className="col-span-4 border-r border-[#E5DDD3] pr-6">
                  <p className="type-label text-[#A85D2B]">14 Manufacturing Capabilities</p>
                  <h3 className="mt-3 font-display text-[24px] font-semibold leading-tight text-[#1C1613]">
                    From structural development to turnkey execution.
                  </h3>
                  <Link to="/services" className="link-copper mt-6 w-fit">
                    Explore all 14 services
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-3 gap-x-6 gap-y-4">
                  {SERVICES.slice(0, 9).map((svc) => (
                    <Link
                      key={svc.slug}
                      to={`/services#${svc.slug}`}
                      className="group flex items-center gap-3 border-b border-[#E5DDD3] pb-2.5 hover:border-[#A85D2B]"
                    >
                      <img
                        src={svc.image}
                        alt={svc.name}
                        className="h-9 w-9 shrink-0 rounded-[2px] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="font-tech text-[10px] text-[#A85D2B]">{svc.code}</p>
                        <p className="truncate text-[13px] font-medium text-[#1C1613] group-hover:text-[#A85D2B]">
                          {svc.name}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Screen Architectural Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[65] flex flex-col bg-[#1C1613] text-[#F7F4EF] lg:hidden"
          >
            <div className="editorial-container flex h-[74px] items-center justify-between border-b border-white/15">
              <div className="flex items-center gap-3">
                <BrandMark className="h-8 w-8" strokeColor="#F7F4EF" accentColor="#C59B6D" />
                <span className="font-display text-[15px] font-bold tracking-[0.08em]">
                  GNG CARTONS
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center border border-white/25 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="editorial-container flex flex-1 flex-col justify-between overflow-y-auto py-6">
              <nav aria-label="Mobile links" className="divide-y divide-white/10">
                {NAV_ITEMS.map((item, idx) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 font-display text-[22px] font-medium text-white hover:text-[#C59B6D]"
                  >
                    <span>{item.label}</span>
                    <span className="font-tech text-[12px] text-[#C59B6D]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </Link>
                ))}
              </nav>
              <div className="mt-6 space-y-3 border-t border-white/15 pt-6">
                <a
                  href={`tel:+91${COMPANY.primaryPhone}`}
                  className="flex items-center gap-2 text-[15px] text-white"
                >
                  <Phone className="h-4 w-4 text-[#C59B6D]" />
                  {COMPANY.primaryPhoneFormatted}
                </a>
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper w-full"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
