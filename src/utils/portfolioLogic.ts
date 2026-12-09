import type {
  PortfolioData,
  PortfolioProduct,
  PortfolioProject,
  ProjectCategory,
  TestimonialItem,
} from '../types/portfolio';

export interface VideoEmbedInfo {
  provider: 'youtube' | 'vimeo';
  videoId: string;
  embedUrl: string;
}

export interface OverviewMetrics {
  totalProjects: number;
  publishedProjects: number;
  totalProducts: number;
  publishedProducts: number;
  totalGalleryItems: number;
  publishedTestimonials: number;
  totalTestimonials: number;
  publishedServices: number;
}

/**
 * Resolves a local/relative asset path safely for both root hosting and GitHub Pages subpaths.
 */
export function resolveAssetUrl(assetPath: string, baseUrl = './'): string {
  const trimmed = assetPath.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const normalizedPath = trimmed.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Safely parses YouTube or Vimeo links into an embed URL. Rejects untrusted protocols/domains.
 */
export function parseVideoEmbed(rawUrl: string): VideoEmbedInfo | null {
  const input = rawUrl.trim();
  if (!input) return null;

  let parsed: URL;
  try {
    parsed = new URL(input);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0];
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        provider: 'youtube',
        videoId: id,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`,
      };
    }
    return null;
  }

  if (host === 'youtube.com' || host === 'm.youtube.com') {
    let id = parsed.searchParams.get('v') || '';
    if (!id) {
      const parts = parsed.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts') && parts[1]) {
        id = parts[1];
      }
    }
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        provider: 'youtube',
        videoId: id,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`,
      };
    }
    return null;
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const parts = parsed.pathname.split('/').filter(Boolean);
    const candidate = host === 'player.vimeo.com' && parts[0] === 'video' ? parts[1] : parts[0];
    if (candidate && /^\d{5,15}$/.test(candidate)) {
      return {
        provider: 'vimeo',
        videoId: candidate,
        embedUrl: `https://player.vimeo.com/video/${candidate}?autoplay=1`,
      };
    }
    return null;
  }

  return null;
}

/**
 * UTF-8 safe Base64 encoder for GitHub Contents API payloads.
 */
export function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

/**
 * UTF-8 safe Base64 decoder for GitHub Contents API responses.
 */
export function base64ToUtf8(base64: string): string {
  const cleaned = base64.replace(/\s+/g, '');
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function filterAndSortProjects(
  projects: PortfolioProject[],
  category: 'All Works' | ProjectCategory,
  includeUnpublished = false
): PortfolioProject[] {
  return [...projects]
    .filter((p) => (includeUnpublished ? true : p.published))
    .filter((p) => (category === 'All Works' ? true : p.category === category))
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return Number(b.featured) - Number(a.featured);
    });
}

export function filterAndSortProducts(
  products: PortfolioProduct[],
  category = 'All',
  includeUnpublished = false
): PortfolioProduct[] {
  return [...products]
    .filter((p) => (includeUnpublished ? true : p.published))
    .filter((p) => (category === 'All' ? true : p.category === category))
    .sort((a, b) => a.order - b.order);
}

export function getPublishedTestimonials(testimonials: TestimonialItem[]): TestimonialItem[] {
  return [...testimonials]
    .filter((t) => t.published)
    .sort((a, b) => a.order - b.order);
}

export function computeOverviewMetrics(data: PortfolioData): OverviewMetrics {
  return {
    totalProjects: data.projects.length,
    publishedProjects: data.projects.filter((p) => p.published).length,
    totalProducts: data.products.length,
    publishedProducts: data.products.filter((p) => p.published).length,
    totalGalleryItems: data.gallery.length,
    publishedTestimonials: data.testimonials.filter((t) => t.published).length,
    totalTestimonials: data.testimonials.length,
    publishedServices: data.services.filter((s) => s.published).length,
  };
}

/**
 * Moves an item up or down in an ordered array and normalizes sequential order numbers.
 */
export function reorderByDirection<T extends { id: string; order: number }>(
  items: T[],
  id: string,
  direction: 'up' | 'down'
): T[] {
  const sorted = [...items].sort((a, b) => a.order - b.order);
  const index = sorted.findIndex((item) => item.id === id);
  if (index === -1) return sorted;

  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= sorted.length) return sorted;

  const next = [...sorted];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);

  return next.map((item, idx) => ({
    ...item,
    order: idx + 1,
  }));
}

export function generateSafeUploadFilename(originalName: string, prefix = 'asset', ext = 'webp'): string {
  const baseName = originalName
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32) || 'upload';
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${prefix}-${baseName}-${stamp}-${rand}.${ext}`;
}

export function validateProjectInput(input: Partial<PortfolioProject>): string[] {
  const errors: string[] = [];
  if (!input.title || !input.title.trim()) {
    errors.push('Project title is required.');
  }
  if (!input.category) {
    errors.push('Category is required.');
  }
  if (!input.summary || !input.summary.trim()) {
    errors.push('Short summary is required.');
  }
  if (input.videoUrl && input.videoUrl.trim() && !parseVideoEmbed(input.videoUrl)) {
    errors.push('Video URL must be a valid YouTube or Vimeo link.');
  }
  return errors;
}

export function validateProductInput(input: Partial<PortfolioProduct>): string[] {
  const errors: string[] = [];
  if (!input.title || !input.title.trim()) {
    errors.push('Product title is required.');
  }
  if (!input.category || !input.category.trim()) {
    errors.push('Product category is required.');
  }
  if (!input.shortDescription || !input.shortDescription.trim()) {
    errors.push('Short description is required.');
  }
  if (input.externalUrl && input.externalUrl.trim()) {
    try {
      const url = new URL(input.externalUrl.trim());
      if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        errors.push('External URL must start with https:// or http://.');
      }
    } catch {
      errors.push('External URL is not a valid web address.');
    }
  }
  return errors;
}

const CLAUSE_BREAK_WORDS = new Set([
  'and',
  'into',
  'with',
  'from',
  'for',
  'through',
  'where',
  'while',
  'until',
  'across',
  'around',
]);

/**
 * Splits prose into natural readable phrase chunks along punctuation and clause boundaries
 * so camera autofocus brackets can capture cohesive multi-word phrases cleanly.
 */
export function splitIntoFocusChunks(text: string, maxWordsPerChunk = 4): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return [];

  const punctuationGroups = cleaned
    .split(/(?<=[,;:.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  const chunks: string[] = [];

  for (const group of punctuationGroups) {
    const words = group.split(' ').filter(Boolean);
    if (words.length <= maxWordsPerChunk && group.length <= 36) {
      chunks.push(group);
      continue;
    }

    let current: string[] = [];
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const lower = word.toLowerCase().replace(/[^a-z]/g, '');
      const currentLen = current.join(' ').length;

      const hitClauseBoundary = current.length >= 2 && CLAUSE_BREAK_WORDS.has(lower);
      const hitLimit =
        current.length >= maxWordsPerChunk ||
        (current.length >= 2 && currentLen + 1 + word.length > 36);

      if (current.length > 0 && (hitClauseBoundary || hitLimit)) {
        chunks.push(current.join(' '));
        current = [word];
      } else {
        current.push(word);
      }
    }

    if (current.length > 0) {
      chunks.push(current.join(' '));
    }
  }

  return chunks;
}

