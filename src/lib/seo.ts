import { useEffect } from 'react';
import { SITE_URL, BUSINESS } from '@/data/business';

type SeoProps = {
  title: string;
  description: string;
  path: string;
  jsonLd?: object | object[];
  ogType?: string;
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo({ title, description, path, jsonLd, ogType = 'website' }: SeoProps) {
  useEffect(() => {
    const url = `${SITE_URL.replace(/\/$/, '')}${path === '/' ? '/' : path}`;
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', 'index, follow');

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', BUSINESS.name);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const id = 'page-jsonld';
    document.getElementById(id)?.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, ogType, JSON.stringify(jsonLd)]);
}

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'PestControlService',
    name: BUSINESS.name,
    telephone: BUSINESS.phoneRaw,
    url: SITE_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.zip,
      addressCountry: 'US',
    },
    priceRange: '$',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '4',
    },
    review: [
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Joseph Alfonso' },
        reviewRating: { '@type': 'Rating', ratingValue: '5' },
        reviewBody: 'The customer service at this pest control company is great. The staff was friendly, knowledgeable, and eager to explain what needed to be done. I like how professional they are when they get rid of pests. Something to think about for sure.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Tommie Williams' },
        reviewRating: { '@type': 'Rating', ratingValue: '5' },
        reviewBody: 'This is a great pest control company with helpful employees. It was easy to talk to them, and they answered all of my questions. It was easy to talk about ways to get rid of pests with them. I would strongly suggest that you use their services.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Frank Landry' },
        reviewRating: { '@type': 'Rating', ratingValue: '5' },
        reviewBody: 'Great service for getting rid of pests. They came on time, were polite, and were easy to work with. They explained the process and answered my questions. I liked how thorough and detailed they were. A good way to get rid of pests in the home.',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'A Google User' },
        reviewRating: { '@type': 'Rating', ratingValue: '5' },
        reviewBody: 'Very dependable company that gets rid of pests. Making appointments was easy, talking to them was crystal clear, and the job was done properly.',
      },
    ],
    areaServed: ['Highland Park, CA', 'Eagle Rock, CA', 'Glassell Park, CA', 'Mount Washington, CA', 'Los Angeles, CA', 'Pasadena, CA', 'Glendale, CA', 'South Pasadena, CA', 'Alhambra, CA', 'Burbank, CA'].map((name) => ({ '@type': 'City', name })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL.replace(/\/$/, '')}${item.path}`,
    })),
  };
}

export function serviceJsonLd(serviceName: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: serviceName,
    description,
    url: `${SITE_URL.replace(/\/$/, '')}${path}`,
    provider: {
      '@type': 'PestControlService',
      name: BUSINESS.name,
      telephone: BUSINESS.phoneRaw,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.address.street,
        addressLocality: BUSINESS.address.city,
        addressRegion: BUSINESS.address.state,
        postalCode: BUSINESS.address.zip,
        addressCountry: 'US',
      },
    },
    areaServed: { '@type': 'City', name: 'Highland Park' },
  };
}
