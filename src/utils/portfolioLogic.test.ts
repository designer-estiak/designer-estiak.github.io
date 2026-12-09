import test from 'node:test';
import assert from 'node:assert/strict';
import {
  base64ToUtf8,
  computeOverviewMetrics,
  filterAndSortProducts,
  filterAndSortProjects,
  generateSafeUploadFilename,
  getPublishedTestimonials,
  parseVideoEmbed,
  reorderByDirection,
  resolveAssetUrl,
  splitIntoFocusChunks,
  utf8ToBase64,
  validateProductInput,
  validateProjectInput,
} from './portfolioLogic';
import { DEFAULT_PORTFOLIO_DATA } from '../services/portfolioService';

test('resolveAssetUrl handles relative, root, and external URLs cleanly', () => {
  assert.equal(resolveAssetUrl('assets/aistudio/hero.png', './'), './assets/aistudio/hero.png');
  assert.equal(resolveAssetUrl('/uploads/shot.webp', '/portfolio/'), '/portfolio/uploads/shot.webp');
  assert.equal(resolveAssetUrl('https://example.com/img.webp', '/portfolio/'), 'https://example.com/img.webp');
  assert.equal(resolveAssetUrl('', './'), '');
});

test('parseVideoEmbed supports YouTube, youtu.be, Shorts, and Vimeo while rejecting invalid URLs', () => {
  const ytWatch = parseVideoEmbed('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(ytWatch?.provider, 'youtube');
  assert.equal(ytWatch?.videoId, 'dQw4w9WgXcQ');

  const ytShort = parseVideoEmbed('https://youtu.be/abc123XYZ_9');
  assert.equal(ytShort?.provider, 'youtube');
  assert.equal(ytShort?.videoId, 'abc123XYZ_9');

  const vimeo = parseVideoEmbed('https://vimeo.com/76979871');
  assert.equal(vimeo?.provider, 'vimeo');
  assert.equal(vimeo?.videoId, '76979871');

  assert.equal(parseVideoEmbed('javascript:alert(1)'), null);
  assert.equal(parseVideoEmbed('https://example.com/video.mp4'), null);
});

test('utf8ToBase64 and base64ToUtf8 preserve Unicode characters accurately', () => {
  const original = JSON.stringify({
    title: 'Estiak Hasan — Cinematographer · 01',
    note: 'Warm light & shadows © 2026',
  });
  const encoded = utf8ToBase64(original);
  const decoded = base64ToUtf8(encoded);
  assert.equal(decoded, original);
});

test('filterAndSortProjects filters by category and publication status', () => {
  const all = filterAndSortProjects(DEFAULT_PORTFOLIO_DATA.projects, 'All Works');
  assert.equal(all.length, 3);

  const cinemaOnly = filterAndSortProjects(DEFAULT_PORTFOLIO_DATA.projects, 'Cinematography');
  assert.equal(cinemaOnly.length, 1);
  assert.equal(cinemaOnly[0].category, 'Cinematography');

  const withDraft = [
    ...DEFAULT_PORTFOLIO_DATA.projects,
    {
      ...DEFAULT_PORTFOLIO_DATA.projects[0],
      id: 'draft-1',
      published: false,
    },
  ];
  assert.equal(filterAndSortProjects(withDraft, 'All Works', false).length, 3);
  assert.equal(filterAndSortProjects(withDraft, 'All Works', true).length, 4);
});

test('filterAndSortProducts and getPublishedTestimonials behave consistently', () => {
  const products = filterAndSortProducts(DEFAULT_PORTFOLIO_DATA.products, 'Color & LUTs');
  assert.equal(products.length, 1);
  assert.equal(products[0].id, 'prod-sample-lut');

  const publishedTestimonials = getPublishedTestimonials(DEFAULT_PORTFOLIO_DATA.testimonials);
  assert.equal(publishedTestimonials.length, 0);
});

test('reorderByDirection swaps items and normalizes sequential order numbers', () => {
  const items = [
    { id: 'a', order: 1 },
    { id: 'b', order: 2 },
    { id: 'c', order: 3 },
  ];
  const movedUp = reorderByDirection(items, 'c', 'up');
  assert.deepEqual(
    movedUp.map((i) => `${i.id}:${i.order}`),
    ['a:1', 'c:2', 'b:3']
  );

  const boundary = reorderByDirection(movedUp, 'a', 'up');
  assert.deepEqual(
    boundary.map((i) => i.id),
    ['a', 'c', 'b']
  );
});

test('computeOverviewMetrics reflects actual project and product counts', () => {
  const metrics = computeOverviewMetrics(DEFAULT_PORTFOLIO_DATA);
  assert.equal(metrics.totalProjects, 3);
  assert.equal(metrics.publishedProjects, 3);
  assert.equal(metrics.totalProducts, 2);
  assert.equal(metrics.publishedTestimonials, 0);
  assert.equal(metrics.publishedServices, 3);
});

test('validation rejects missing required fields and invalid URLs', () => {
  const projErrors = validateProjectInput({ title: '', summary: '', videoUrl: 'not-a-url' });
  assert.equal(projErrors.length, 4);

  const prodErrors = validateProductInput({
    title: 'LUTs',
    category: 'Color',
    shortDescription: 'Desc',
    externalUrl: 'ftp://bad.example.com',
  });
  assert.equal(prodErrors.length, 1);

  const filename = generateSafeUploadFilename('My Portrait (Final).JPG', 'hero', 'webp');
  assert.match(filename, /^hero-my-portrait-final-[a-z0-9]+-[a-z0-9]+\.webp$/);
});

test('splitIntoFocusChunks preserves comma and clause phrase boundaries cleanly', () => {
  const heroCopy =
    'I capture moments, create visual stories, and transform creative ideas into powerful visual experiences.';
  assert.deepEqual(splitIntoFocusChunks(heroCopy), [
    'I capture moments,',
    'create visual stories,',
    'and transform creative ideas',
    'into powerful visual experiences.',
  ]);
  assert.deepEqual(splitIntoFocusChunks(''), []);
});
