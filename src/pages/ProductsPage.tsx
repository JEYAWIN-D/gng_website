import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, Search, X } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ComparisonMatrix } from '@/components/ComparisonMatrix';
import { PlyXRayInspector } from '@/components/PlyXRayInspector';
import { useEnquiryTray } from '@/context/EnquiryTrayContext';
import { EDITORIAL_EASE } from '@/components/MotionPrimitives';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategorySlug,
} from '@/data/productsData';

export const ProductsPage: React.FC = () => {
  const { addItem, hasItem, openQuickEnquiry } = useEnquiryTray();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') as ProductCategorySlug | 'all' | null;
  const activeCategory: ProductCategorySlug | 'all' =
    rawCategory && ['corrugated', 'printed', 'premium', 'specialised'].includes(rawCategory)
      ? rawCategory
      : 'all';

  const [query, setQuery] = useState('');

  const handleCategoryChange = (slug: ProductCategorySlug | 'all') => {
    if (slug === 'all') setSearchParams({});
    else setSearchParams({ category: slug });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchCat = activeCategory === 'all' || product.category === activeCategory;
      const matchQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.applications.some((a) => a.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [activeCategory, query]);

  return (
    <>
      <SeoHead
        title="Products Catalogue | GNG Cartons Private Limited, Hosur"
        description="Explore all 23 packaging solutions across Corrugated, Printed, Premium Rigid, and Specialised Foam/Cold-Chain divisions."
        canonicalPath="/products"
      />

      <section className="bg-[#F7F4EF] pb-12 pt-32 lg:pt-36">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products' }]} />
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="type-label text-[#A85D2B]">Product Finder // 23 Solutions</p>
              <h1 className="type-page mt-3 text-[#1C1613]">
                Packaging, Considered from Every Angle.
              </h1>
            </div>
            <p className="type-body text-[#5A534D] lg:col-span-4">
              Filter instantly by division or keyword, compare structures side-by-side, or bundle
              items into the multi-product RFQ Tray.
            </p>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-5 border-y border-[#E5DDD3] py-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Product categories">
              {[
                { slug: 'all' as const, label: 'All Divisions' },
                ...PRODUCT_CATEGORIES.map((c) => ({ slug: c.slug, label: c.shortName })),
              ].map((tab) => {
                const isActive = activeCategory === tab.slug;
                return (
                  <button
                    key={tab.slug}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(tab.slug)}
                    className={`relative rounded-[3px] px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-[#5A534D] hover:text-[#1C1613]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="products-tab-indicator"
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-[3px] bg-[#1C1613]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A534D]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search boxes, foam, uses..."
                aria-label="Search products"
                className="w-full rounded-[3px] border border-[#E5DDD3] bg-white py-2.5 pl-9 pr-9 text-[15px] text-[#1C1613] focus:border-[#A85D2B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A534D]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="editorial-container">
          {filteredProducts.length === 0 ? (
            <div className="rounded-[4px] border border-[#E5DDD3] bg-[#F7F4EF] p-12 text-center">
              <h2 className="type-card text-[#1C1613]">No matching products found.</h2>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('all');
                }}
                className="btn-dark mt-6"
              >
                Reset Catalogue
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const inTray = hasItem(product.slug);
                return (
                  <article
                    key={product.slug}
                    className="group flex flex-col overflow-hidden rounded-[4px] border border-[#E5DDD3] bg-white transition-shadow hover:shadow-lg"
                  >
                    <Link to={`/products/${product.slug}`} className="block aspect-[4/3] overflow-hidden bg-[#EEE8DF]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#A85D2B]">
                          {product.categoryLabel}
                        </p>
                        <Link to={`/products/${product.slug}`}>
                          <h2 className="type-card mt-2 text-[#1C1613] hover:text-[#A85D2B]">
                            {product.name}
                          </h2>
                        </Link>
                        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5A534D]">
                          {product.tagline}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center gap-2 border-t border-[#E5DDD3] pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              slug: product.slug,
                              name: product.name,
                              categoryLabel: product.categoryLabel,
                              image: product.image,
                            })
                          }
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-[3px] border px-3 py-2 text-[13px] font-semibold transition-colors ${
                            inTray
                              ? 'border-[#1C1613] bg-[#1C1613] text-white'
                              : 'border-[#E5DDD3] bg-[#F7F4EF] text-[#1C1613] hover:border-[#A85D2B]'
                          }`}
                        >
                          {inTray ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {inTray ? 'In Tray' : 'Add to Tray'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openQuickEnquiry(product.name, 'product')}
                          className="inline-flex items-center justify-center gap-1 rounded-[3px] bg-[#A85D2B] px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-[#8F4D22]"
                        >
                          Enquire
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#F7F4EF] py-16 lg:py-24">
        <div className="editorial-container space-y-12">
          <ComparisonMatrix />
          <PlyXRayInspector />
        </div>
      </section>
    </>
  );
};
