import { BRAND } from '../config/brand'

export const ORGANIZATION_ID = `${BRAND.website}/#organization`

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${BRAND.website}${item.path === '/' ? '/' : item.path}`,
    })),
  }
}

export function buildFaqSchema(faqItems) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export function buildServiceSchema({ name, description, serviceType, path, areaServed = BRAND.country }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: serviceType || name,
    url: `${BRAND.website}${path}`,
    areaServed: {
      '@type': 'Country',
      name: areaServed,
    },
    provider: {
      '@id': ORGANIZATION_ID,
    },
  }
}

export function buildServiceCatalogSchema(categories) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${BRAND.name} Services`,
    itemListElement: categories.map((cat, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: cat.title,
        description: cat.desc,
        url: `${BRAND.website}${cat.href}`,
        provider: {
          '@id': ORGANIZATION_ID,
        },
        areaServed: {
          '@type': 'Country',
          name: BRAND.country,
        },
      },
    })),
  }
}

export function buildPackageCatalogSchema(packages) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${BRAND.name} Holiday & Tour Packages`,
    itemListElement: packages.map((pkg, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: pkg.title,
        description: pkg.desc,
        url: `${BRAND.website}/packages/${pkg.slug}`,
        provider: {
          '@id': ORGANIZATION_ID,
        },
        areaServed: {
          '@type': 'Country',
          name: BRAND.country,
        },
      },
    })),
  }
}
