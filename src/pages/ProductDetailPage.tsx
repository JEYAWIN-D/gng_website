import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Plus } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ImageCurtain } from '@/components/MotionPrimitives';
import { PlyXRayInspector } from '@/components/PlyXRayInspector';
import { LazyCorrugatedBox3DInspector } from '@/components/three/Lazy3DWrapper';
import { useEnquiryTray } from '@/context/EnquiryTrayContext';
import { COMPANY } from '@/config/company';
import { getProductBySlug, getRelatedProducts } from '@/data/productsData';

export const ProductDetailPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const { addItem, hasItem, openQuickEnquiry } = useEnquiryTray();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="flex min-h-[70vh] items-center bg-[#F7F4EF] pt-32">
        <div className="editorial-container text-center">
          <h1 className="type-page text-[#1C1613]">Product not found.</h1>
          <Link to="/products" className="btn-dark mt-8">
            <ArrowLeft className="h-4 w-4" />
            Return to Products
          </Link>
        </div>
      </section>
    );
  }

  const related = getRelatedProducts(product, 3);
  const inTray = hasItem(product.slug);

  const productJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.introduction,
      category: product.categoryLabel,
      image: `https://www.gngcartons.in${product.image}`,
      manufacturer: { '@type': 'Organization', name: COMPANY.name },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${COMPANY.website}/` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${COMPANY.website}/products` },
        { '@type': 'ListItem', position: 3, name: product.name, item: `${COMPANY.website}/products/${product.slug}` },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title={product.seoTitle}
        description={product.seoDescription}
        canonicalPath={`/products/${product.slug}`}
        ogImage={product.image}
        jsonLd={productJsonLd}
      />

      <section className="bg-[#F7F4EF] pb-16 pt-32 lg:pt-36">
        <div className="editorial-container">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: product.categoryLabel, to: `/products?category=${product.category}` },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="type-label text-[#A85D2B]">{product.categoryLabel}</p>
              <h1 className="type-page mt-3 text-[#1C1613]">{product.name}</h1>
              <p className="type-body-lg mt-5 text-[#5A534D]">{product.introduction}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openQuickEnquiry(product.name, 'product')}
                  className="btn-copper"
                >
                  Quick Enquiry
                  <ArrowUpRight className="h-4 w-4" />
                </button>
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
                  className={inTray ? 'btn-dark' : 'btn-outline-dark'}
                >
                  {inTray ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {inTray ? 'Added to RFQ Tray' : 'Add to RFQ Tray'}
                </button>
                <a
                  href={COMPANY.buildWhatsAppUrl(`Hello GNG Cartons, I am interested in ${product.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ImageCurtain
                src={product.image}
                alt={product.name}
                priority
                className="aspect-[16/10] w-full rounded-[4px] border border-[#E5DDD3]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5DDD3] bg-white py-20">
        <div className="editorial-container grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <p className="type-label text-[#A85D2B]">Overview</p>
              <h2 className="type-section mt-2 text-[#1C1613]">
                Structural &amp; Packaging Perspective
              </h2>
              <div className="mt-5 space-y-4 text-[16.5px] leading-relaxed text-[#5A534D]">
                {product.description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-[#E5DDD3] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="type-label text-[#A85D2B]">Materials</h3>
                <ul className="mt-4 space-y-2.5 text-[15.5px] text-[#1C1613]">
                  {product.materials.map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#A85D2B]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="type-label text-[#A85D2B]">Construction</h3>
                <ul className="mt-4 space-y-2.5 text-[15.5px] text-[#1C1613]">
                  {product.construction.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#A85D2B]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-[#E5DDD3] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="type-label text-[#A85D2B]">Finishing Options</h3>
                <ul className="mt-3 space-y-2 text-[15px] text-[#5A534D]">
                  {product.finishing.map((f) => (
                    <li key={f} className="border-b border-[#E5DDD3]/70 pb-2">{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="type-label text-[#A85D2B]">Practical Benefits</h3>
                <ul className="mt-3 space-y-2 text-[15px] text-[#5A534D]">
                  {product.benefits.map((b) => (
                    <li key={b} className="border-b border-[#E5DDD3]/70 pb-2">{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <ImageCurtain
              src={product.secondaryImage}
              alt={`${product.name} angle detail`}
              className="aspect-[4/3] w-full rounded-[4px] border border-[#E5DDD3]"
            />
            <ImageCurtain
              src={product.detailImage}
              alt={`${product.name} material context`}
              className="aspect-[16/10] w-full rounded-[4px] border border-[#E5DDD3]"
            />
            <div className="rounded-[4px] border border-[#E5DDD3] bg-[#F7F4EF] p-7">
              <p className="type-label text-[#A85D2B]">Typical Applications</p>
              <ul className="mt-3 divide-y divide-[#E5DDD3]">
                {product.applications.map((app) => (
                  <li key={app} className="py-2.5 text-[15.5px] font-medium text-[#1C1613]">
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {product.category === 'corrugated' && (
        <section className="bg-[#F7F4EF] py-16">
          <div className="editorial-container space-y-8">
            <LazyCorrugatedBox3DInspector />
            <PlyXRayInspector />
          </div>
        </section>
      )}

      <section className="bg-[#EEE8DF] py-20">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="type-label text-[#A85D2B]">Related Solutions</p>
              <h2 className="type-section mt-2 text-[#1C1613]">Explore adjacent packaging</h2>
            </div>
            <Link to="/products" className="link-copper">
              Full catalogue
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/products/${rel.slug}`}
                className="group overflow-hidden rounded-[4px] border border-[#E5DDD3] bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EEE8DF]">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="font-tech text-[11px] uppercase tracking-[0.1em] text-[#A85D2B]">
                    {rel.categoryLabel}
                  </p>
                  <h3 className="type-card mt-1 text-[#1C1613] group-hover:text-[#A85D2B]">
                    {rel.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
