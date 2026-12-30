import { PRODUCTS, PRODUCT_CATEGORIES, type ProductItem } from './productsData';

export interface ProductRegistryRecord {
  id: string;
  slug: string;
  name: string;
  category: ProductItem['category'];
  categoryLabel: string;
  mainImage: string;
  galleryImages: string[];
  altText: string;
  materialType: string;
  relatedIds: string[];
}

/**
 * Strict 1-to-1 Central Product Registry (V2.1 Spec Section 05)
 * Single canonical source for Product Cards, Detail Pages, Mega-Dropdowns,
 * and automated validation via scripts/validateRegistry.mjs.
 */
export const PRODUCT_REGISTRY: ProductRegistryRecord[] = PRODUCTS.map((p, index) => {
  const related = PRODUCTS.filter((other) => other.slug !== p.slug)
    .sort((a, b) => (a.category === p.category ? -1 : b.category === p.category ? 1 : 0))
    .slice(0, 3)
    .map((r) => r.slug);

  return {
    id: `GNG-PRD-${String(index + 1).padStart(3, '0')}`,
    slug: p.slug,
    name: p.name,
    category: p.category,
    categoryLabel: p.categoryLabel,
    mainImage: p.image,
    galleryImages: [p.image, p.secondaryImage, p.detailImage],
    altText: `${p.name} — ${p.tagline}`,
    materialType: p.materials[0] || p.categoryLabel,
    relatedIds: related,
  };
});

export { PRODUCT_CATEGORIES };
