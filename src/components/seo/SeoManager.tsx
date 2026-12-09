import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  buildSeoKeywords,
  buildStructuredDataGraph,
  resolveAbsoluteAssetUrl,
  resolveCanonicalUrl,
} from '../../utils/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  if (!href) return;
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoManager() {
  const { data } = usePortfolio();
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  useEffect(() => {
    const origin = window.location.origin;
    const path = window.location.pathname || '/';
    const baseUrl = import.meta.env.BASE_URL || './';
    const canonicalUrl = resolveCanonicalUrl(data.website.canonicalUrl, origin, path);
    const ogImageAbs = resolveAbsoluteAssetUrl(
      data.website.ogImage || data.profile.heroImage,
      canonicalUrl,
      baseUrl
    );
    const title = isAdminRoute
      ? `Admin CMS | ${data.profile.fullName}`
      : data.website.seoTitle || `${data.profile.fullName} — Cinematographer, Photographer & Designer`;
    const description =
      data.website.seoDescription || data.profile.heroIntro;
    const robotsDirective = isAdminRoute
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', buildSeoKeywords(data));
    upsertMeta('name', 'author', data.profile.fullName);
    upsertMeta('name', 'robots', robotsDirective);
    upsertLink('canonical', canonicalUrl);

    // OpenGraph Card Tags
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:site_name', data.profile.fullName);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    if (ogImageAbs) {
      upsertMeta('property', 'og:image', ogImageAbs);
      upsertMeta('property', 'og:image:alt', data.profile.heroImageAlt || `${data.profile.fullName} portrait`);
    }

    // Twitter / X Card Tags
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    if (ogImageAbs) {
      upsertMeta('name', 'twitter:image', ogImageAbs);
      upsertMeta('name', 'twitter:image:alt', data.profile.heroImageAlt || `${data.profile.fullName} portrait`);
    }

    // Structured Data Schema.org @graph (only indexed routes)
    if (!isAdminRoute) {
      let scriptEl = document.getElementById('structured-data-graph') as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = 'structured-data-graph';
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(
        buildStructuredDataGraph(data, origin, path, baseUrl),
        null,
        2
      );
    }
  }, [data, isAdminRoute]);

  return null;
}
