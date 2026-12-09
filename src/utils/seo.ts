import type { PortfolioData } from '../types/portfolio';
import {
  filterAndSortProducts,
  filterAndSortProjects,
  resolveAssetUrl,
} from './portfolioLogic';

export interface SeoHealthCheck {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface SeoHealthSummary {
  score: number;
  titleLength: number;
  descriptionLength: number;
  checks: SeoHealthCheck[];
}

export function resolveCanonicalUrl(
  configuredCanonical: string,
  origin = 'https://estiakhasan.com',
  pathname = '/'
): string {
  const trimmed = configuredCanonical.trim();
  if (trimmed) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch {
      // Fall back to runtime origin + pathname if configured URL is incomplete
    }
  }

  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${cleanOrigin}${cleanPath}`;
}

export function resolveAbsoluteAssetUrl(
  assetPath: string,
  siteUrl: string,
  baseUrl = './'
): string {
  const resolved = resolveAssetUrl(assetPath, baseUrl);
  if (!resolved) return '';
  if (/^https?:\/\//i.test(resolved) || resolved.startsWith('data:')) {
    return resolved;
  }

  try {
    return new URL(resolved, siteUrl).toString();
  } catch {
    return resolved;
  }
}

export function buildSeoKeywords(data: PortfolioData): string {
  const raw = [
    data.profile.fullName,
    ...data.profile.professions,
    ...data.about.expertise,
    ...data.services.filter((s) => s.published).map((s) => s.title),
    'Visual Storytelling',
    'Creative Portfolio',
  ];

  const seen = new Set<string>();
  const unique: string[] = [];
  for (const entry of raw) {
    const cleaned = entry.trim();
    const key = cleaned.toLowerCase();
    if (cleaned && !seen.has(key)) {
      seen.add(key);
      unique.push(cleaned);
    }
  }
  return unique.join(', ');
}

export function buildStructuredDataGraph(
  data: PortfolioData,
  origin = 'https://estiakhasan.com',
  pathname = '/',
  baseUrl = './'
): Record<string, unknown> {
  const siteUrl = resolveCanonicalUrl(data.website.canonicalUrl, origin, pathname);
  const rootUrl = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;

  const personId = `${siteUrl}#person`;
  const websiteId = `${siteUrl}#website`;
  const webpageId = `${siteUrl}#webpage`;
  const primaryImageId = `${siteUrl}#primaryimage`;
  const offerCatalogId = `${siteUrl}#services-catalog`;

  const heroImageAbs = resolveAbsoluteAssetUrl(
    data.website.ogImage || data.profile.heroImage,
    siteUrl,
    baseUrl
  );

  const sameAs = data.socialLinks
    .filter((link) => link.visible && /^https?:\/\//i.test(link.url.trim()))
    .map((link) => link.url.trim());

  const publishedServices = [...data.services]
    .filter((s) => s.published)
    .sort((a, b) => a.order - b.order);

  const publishedProjects = filterAndSortProjects(data.projects, 'All Works', false);
  const publishedProducts = data.website.showProductsSection
    ? filterAndSortProducts(data.products, 'All', false)
    : [];

  const personEntity: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: data.profile.fullName,
    alternateName: data.profile.brandName,
    url: siteUrl,
    jobTitle: data.profile.professions,
    description: data.website.seoDescription || data.profile.heroIntro,
    knowsAbout: Array.from(
      new Set([
        ...data.profile.professions,
        ...data.about.expertise,
        'Visual Storytelling',
        'Color Grading',
      ])
    ),
  };

  if (heroImageAbs) {
    personEntity.image = heroImageAbs;
  }
  if (data.contact.email.trim()) {
    personEntity.email = `mailto:${data.contact.email.trim()}`;
  }
  if (data.contact.phone.trim()) {
    personEntity.telephone = data.contact.phone.trim();
  }
  if (sameAs.length > 0) {
    personEntity.sameAs = sameAs;
  }
  if (data.contact.location.trim()) {
    personEntity.homeLocation = {
      '@type': 'Place',
      name: data.contact.location.trim(),
    };
  }

  const websiteEntity: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: rootUrl,
    name: data.profile.fullName,
    alternateName: data.profile.brandName,
    description: data.website.seoDescription,
    inLanguage: 'en',
    publisher: { '@id': personId },
  };

  const webpageEntity: Record<string, unknown> = {
    '@type': 'ProfilePage',
    '@id': webpageId,
    url: siteUrl,
    name: data.website.seoTitle,
    description: data.website.seoDescription,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    mainEntity: { '@id': personId },
    about: { '@id': personId },
  };

  if (data.updatedAt) {
    webpageEntity.dateModified = data.updatedAt;
  }
  if (heroImageAbs) {
    webpageEntity.primaryImageOfPage = { '@id': primaryImageId };
  }

  const graph: Array<Record<string, unknown>> = [websiteEntity, personEntity, webpageEntity];

  if (heroImageAbs) {
    graph.push({
      '@type': 'ImageObject',
      '@id': primaryImageId,
      url: heroImageAbs,
      contentUrl: heroImageAbs,
      caption: data.profile.heroImageAlt || `${data.profile.fullName} portrait`,
      creator: { '@id': personId },
    });
  }

  if (publishedServices.length > 0) {
    graph.push({
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}#studio`,
      name: `${data.profile.fullName} Studio`,
      url: siteUrl,
      provider: { '@id': personId },
      description: data.about.intro || data.website.seoDescription,
      telephone: data.contact.phone.trim() || undefined,
      email: data.contact.email.trim() || undefined,
      image: heroImageAbs || undefined,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        '@id': offerCatalogId,
        name: 'Creative Services',
        itemListElement: publishedServices.map((srv, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          itemOffered: {
            '@type': 'Service',
            name: srv.title,
            serviceType: srv.subtitle,
            description: srv.description,
            provider: { '@id': personId },
          },
        })),
      },
    });
  }

  if (publishedProjects.length > 0) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${siteUrl}#portfolio`,
      name: `${data.profile.fullName} Selected Works`,
      numberOfItems: publishedProjects.length,
      itemListElement: publishedProjects.map((project, idx) => {
        const coverAbs = project.coverImage
          ? resolveAbsoluteAssetUrl(project.coverImage, siteUrl, baseUrl)
          : heroImageAbs;

        const creativeWork: Record<string, unknown> = {
          '@type': 'CreativeWork',
          name: project.title,
          genre: project.category,
          description: project.summary,
          creator: { '@id': personId },
        };
        if (coverAbs) {
          creativeWork.image = coverAbs;
        }
        if (project.videoUrl && /^https?:\/\//i.test(project.videoUrl.trim())) {
          creativeWork.url = project.videoUrl.trim();
        }
        return {
          '@type': 'ListItem',
          position: idx + 1,
          item: creativeWork,
        };
      }),
    });
  }

  if (publishedProducts.length > 0) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${siteUrl}#products`,
      name: `${data.profile.fullName} Creative Products`,
      numberOfItems: publishedProducts.length,
      itemListElement: publishedProducts.map((product, idx) => {
        const imgAbs = product.coverImage
          ? resolveAbsoluteAssetUrl(product.coverImage, siteUrl, baseUrl)
          : heroImageAbs;
        const item: Record<string, unknown> = {
          '@type': 'Product',
          name: product.title,
          category: product.category,
          description: product.shortDescription,
          brand: {
            '@type': 'Brand',
            name: data.profile.brandName,
          },
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            url:
              product.externalUrl && /^https?:\/\//i.test(product.externalUrl.trim())
                ? product.externalUrl.trim()
                : `${siteUrl}#contact`,
          },
        };
        if (imgAbs) {
          item.image = imgAbs;
        }
        return {
          '@type': 'ListItem',
          position: idx + 1,
          item,
        };
      }),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildSitemapXml(canonicalUrl: string, updatedAt?: string): string {
  const baseUrl = resolveCanonicalUrl(canonicalUrl, 'https://estiakhasan.com', '/');
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const lastmod = (updatedAt || new Date().toISOString()).slice(0, 10);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${normalizedBase}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

export function buildRobotsTxt(canonicalUrl: string): string {
  const baseUrl = resolveCanonicalUrl(canonicalUrl, 'https://estiakhasan.com', '/');
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  return `User-agent: *
Allow: /

Sitemap: ${normalizedBase}sitemap.xml
`;
}

export function evaluateSeoHealth(data: PortfolioData): SeoHealthSummary {
  const titleLen = data.website.seoTitle.trim().length;
  const descLen = data.website.seoDescription.trim().length;
  const canonicalTrimmed = data.website.canonicalUrl.trim();
  const hasValidCanonical = /^https?:\/\/.+/i.test(canonicalTrimmed);
  const hasOgImage = Boolean((data.website.ogImage || data.profile.heroImage).trim());
  const hasSocials = data.socialLinks.some((s) => s.visible && /^https?:\/\//i.test(s.url.trim()));
  const publishedProjects = data.projects.filter((p) => p.published).length;

  const checks: SeoHealthCheck[] = [
    {
      id: 'title',
      label: 'SEO Title Length (30–60 chars)',
      passed: titleLen >= 30 && titleLen <= 60,
      detail: `${titleLen} characters`,
    },
    {
      id: 'description',
      label: 'Meta Description Length (120–160 chars)',
      passed: descLen >= 120 && descLen <= 160,
      detail: `${descLen} characters`,
    },
    {
      id: 'og-image',
      label: 'OpenGraph Social Share Image',
      passed: hasOgImage,
      detail: hasOgImage ? 'Configured for rich link cards' : 'Add ogImage or heroImage',
    },
    {
      id: 'schema',
      label: 'Schema.org Structured Data Graph',
      passed: Boolean(data.profile.fullName && data.services.some((s) => s.published)),
      detail: `Person, ProfilePage, Studio Services & ${publishedProjects} Works`,
    },
    {
      id: 'canonical',
      label: 'Production Canonical Domain',
      passed: hasValidCanonical,
      detail: hasValidCanonical
        ? canonicalTrimmed
        : 'Using runtime origin; set custom domain before launch',
    },
    {
      id: 'socials',
      label: 'Verified SameAs Social Profiles',
      passed: hasSocials,
      detail: hasSocials ? 'Linked in Schema.org Person' : 'Enable public social links to boost entity authority',
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  return {
    score,
    titleLength: titleLen,
    descriptionLength: descLen,
    checks,
  };
}
