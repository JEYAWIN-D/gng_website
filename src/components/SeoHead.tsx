import { useEffect } from 'react';
import { COMPANY } from '@/data/siteData';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  canonicalPath,
  ogImage = '/images/hero-facility.png',
  jsonLd,
}) => {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attribute: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) el.setAttribute('property', prop);
        } else {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attribute, value);
    };

    const fullCanonical = `${COMPANY.website}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`;
    const fullImage = ogImage.startsWith('http') ? ogImage : `${COMPANY.website}${ogImage}`;

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', fullCanonical);
    setMeta('meta[property="og:image"]', 'content', fullImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullCanonical);

    // Structured data
    const scriptId = 'gng-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const baseOrganization = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: COMPANY.name,
      url: COMPANY.website,
      email: COMPANY.email,
      telephone: COMPANY.primaryPhoneFormatted,
      description:
        'Printing and packaging manufacturer in Hosur, Tamil Nadu specializing in corrugated boxes, printed duplex cartons, E-flute boards, rigid boxes, and industrial packaging solutions.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'D No. 3/188, Gandhi Nagar, Thorapalli Agraharam (Pennamadam)',
        addressLocality: 'Hosur',
        addressRegion: 'Tamil Nadu',
        postalCode: '635109',
        addressCountry: 'IN',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: COMPANY.primaryPhoneFormatted,
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Tamil'],
        },
      ],
    };

    const payload = jsonLd ? [baseOrganization, ...(Array.isArray(jsonLd) ? jsonLd : [jsonLd])] : baseOrganization;

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload);
    document.head.appendChild(script);

    return () => {
      const cleanup = document.getElementById(scriptId);
      if (cleanup) cleanup.remove();
    };
  }, [title, description, canonicalPath, ogImage, jsonLd]);

  return null;
};
