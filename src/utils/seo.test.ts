import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PORTFOLIO_DATA } from '../services/portfolioService';
import {
  buildRobotsTxt,
  buildSeoKeywords,
  buildSitemapXml,
  buildStructuredDataGraph,
  evaluateSeoHealth,
  resolveAbsoluteAssetUrl,
  resolveCanonicalUrl,
} from './seo';

test('resolveCanonicalUrl prefers valid configured HTTPS URL and otherwise resolves runtime origin + path', () => {
  assert.equal(
    resolveCanonicalUrl('https://estiakhasan.com/', 'https://preview.example.com', '/'),
    'https://estiakhasan.com/'
  );
  assert.equal(
    resolveCanonicalUrl('', 'https://username.github.io', '/portfolio/'),
    'https://username.github.io/portfolio/'
  );
  assert.equal(
    resolveCanonicalUrl('javascript:alert(1)', 'https://estiakhasan.com', '/'),
    'https://estiakhasan.com/'
  );
});

test('resolveAbsoluteAssetUrl resolves relative local assets to absolute HTTPS URLs for OpenGraph crawlers', () => {
  assert.equal(
    resolveAbsoluteAssetUrl(
      'assets/aistudio/Cinematic_Orange-Lit_Photographer_Portrait_5c5d4b68.png',
      'https://estiakhasan.com/',
      './'
    ),
    'https://estiakhasan.com/assets/aistudio/Cinematic_Orange-Lit_Photographer_Portrait_5c5d4b68.png'
  );
  assert.equal(
    resolveAbsoluteAssetUrl('https://cdn.example.com/og.webp', 'https://estiakhasan.com/', './'),
    'https://cdn.example.com/og.webp'
  );
});

test('buildStructuredDataGraph generates complete Schema.org @graph with Person, WebSite, ProfilePage, Studio Services, Works, and Products', () => {
  const graphDoc = buildStructuredDataGraph(
    DEFAULT_PORTFOLIO_DATA,
    'https://estiakhasan.com',
    '/',
    './'
  ) as { '@context': string; '@graph': Array<Record<string, unknown>> };

  assert.equal(graphDoc['@context'], 'https://schema.org');
  const types = graphDoc['@graph'].map((node) => node['@type']);
  assert.ok(types.includes('WebSite'));
  assert.ok(types.includes('Person'));
  assert.ok(types.includes('ProfilePage'));
  assert.ok(types.includes('ImageObject'));
  assert.ok(types.includes('ProfessionalService'));
  assert.ok(types.includes('ItemList'));

  const person = graphDoc['@graph'].find((n) => n['@type'] === 'Person');
  assert.equal(person?.name, 'Estiak Hasan');
  assert.deepEqual(person?.jobTitle, ['Cinematographer', 'Photographer', 'Graphic Designer']);
});

test('buildSeoKeywords, buildSitemapXml, buildRobotsTxt, and evaluateSeoHealth produce valid SEO outputs', () => {
  const keywords = buildSeoKeywords(DEFAULT_PORTFOLIO_DATA);
  assert.match(keywords, /Estiak Hasan/);
  assert.match(keywords, /Cinematographer/);

  const sitemap = buildSitemapXml('https://estiakhasan.com', '2026-12-09T00:00:00.000Z');
  assert.match(sitemap, /<loc>https:\/\/estiakhasan\.com\/<\/loc>/);
  assert.match(sitemap, /<lastmod>2026-12-09<\/lastmod>/);

  const robots = buildRobotsTxt('https://estiakhasan.com');
  assert.match(robots, /Sitemap: https:\/\/estiakhasan\.com\/sitemap\.xml/);

  const health = evaluateSeoHealth(DEFAULT_PORTFOLIO_DATA);
  assert.ok(health.titleLength >= 30 && health.titleLength <= 60);
  assert.ok(health.descriptionLength >= 120 && health.descriptionLength <= 160);
  assert.ok(health.score >= 60);
});
