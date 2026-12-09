import type { PortfolioData } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/portfolioLogic';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  version: 1,
  updatedAt: '2026-12-08T00:00:00.000Z',
  profile: {
    brandName: 'ESTIAK HASAN',
    firstName: 'Estiak',
    fullName: 'Estiak Hasan',
    availabilityText: 'Available for Projects',
    professions: ['Cinematographer', 'Photographer', 'Graphic Designer'],
    heroIntro:
      'I capture moments, create visual stories, and transform creative ideas into powerful visual experiences.',
    heroImage: 'assets/aistudio/Cinematic_Orange-Lit_Photographer_Portrait_5c5d4b68.png',
    heroImageAlt: 'Estiak Hasan holding a Nikon camera in warm amber studio lighting',
  },
  about: {
    heading: 'Behind the Lens.',
    intro:
      'I am Estiak Hasan, a multidisciplinary visual creator working across cinematography, photography, and graphic design. My focus is crafting cohesive visual stories where framing, light, and composition work together.',
    philosophy:
      'Every frame carries intent. Whether directing motion, capturing an unscripted portrait, or building a brand system, I look for honest emotion, disciplined lighting, and timeless visual restraint.',
    approach:
      'From early concept treatment and visual moodboarding to shooting, color grading, retouching, and final graphic delivery, every stage is handled with precision and unified artistic direction.',
    expertise: [
      'Cinematography & Visual Storytelling',
      'Portrait, Event & Editorial Photography',
      'Brand Identity & Marketing Design',
    ],
    image: '',
    imageAlt: 'Estiak Hasan studio craft',
  },
  services: [
    {
      id: 'srv-cinematography',
      title: 'Cinematography',
      subtitle: 'Motion & Visual Direction',
      description:
        'Cinematic video production and visual storytelling tailored for commercial narratives, creative films, and expressive brand visuals.',
      deliverables: [
        'Cinematic video production',
        'Visual storytelling & framing',
        'Commercial & creative video projects',
      ],
      coverImage: '',
      order: 1,
      published: true,
    },
    {
      id: 'srv-photography',
      title: 'Photography',
      subtitle: 'Light, Portrait & Story',
      description:
        'Intentional photography spanning intimate portraiture, live event coverage, creative editorials, and refined post-production color work.',
      deliverables: [
        'Portrait photography',
        'Event photography',
        'Creative photography',
        'Professional photo editing',
      ],
      coverImage: '',
      order: 2,
      published: true,
    },
    {
      id: 'srv-graphic-design',
      title: 'Graphic Design',
      subtitle: 'Identity & Visual Systems',
      description:
        'Distinctive visual identities, editorial compositions, and cohesive marketing assets built for clarity and lasting visual impact.',
      deliverables: [
        'Brand identity',
        'Social media design',
        'Creative visual compositions',
        'Marketing graphics',
      ],
      coverImage: '',
      order: 3,
      published: true,
    },
  ],
  projects: [
    {
      id: 'proj-sample-cinema',
      title: 'Amber Light Narrative Reel',
      category: 'Cinematography',
      year: 'Editable Sample',
      summary:
        'Atmospheric motion study exploring tungsten key lighting, controlled shadow falloff, and deliberate camera movement.',
      description:
        'Editable sample showcase entry for your cinematography reel. Open the Admin Dashboard to replace this entry with your own project title, cover frame, gallery stills, and YouTube or Vimeo reel link.',
      coverImage: '',
      galleryImages: [],
      videoUrl: '',
      role: 'Director of Photography & Colorist',
      featured: true,
      published: true,
      order: 1,
      isSample: true,
    },
    {
      id: 'proj-sample-photo',
      title: 'Low-Key Portrait Study',
      category: 'Photography',
      year: 'Editable Sample',
      summary:
        'Warm rim-lit portraiture built around natural skin tones, deep obsidian shadows, and tactile wardrobe textures.',
      description:
        'Editable sample showcase entry for your photography portfolio. Upload high-resolution portrait or event frames from the Admin Dashboard to populate this gallery with your own photography.',
      coverImage: '',
      galleryImages: [],
      videoUrl: '',
      role: 'Photographer & Retoucher',
      featured: true,
      published: true,
      order: 2,
      isSample: true,
    },
    {
      id: 'proj-sample-design',
      title: 'Editorial Visual Identity System',
      category: 'Graphic Design',
      year: 'Editable Sample',
      summary:
        'Minimalist typographic hierarchy, campaign posters, and cohesive social templates crafted with balanced negative space.',
      description:
        'Editable sample showcase entry for graphic design work. Use the Admin Dashboard to add brand identities, poster series, social media systems, and marketing visuals.',
      coverImage: '',
      galleryImages: [],
      videoUrl: '',
      role: 'Graphic Designer & Visual Director',
      featured: false,
      published: true,
      order: 3,
      isSample: true,
    },
  ],
  products: [
    {
      id: 'prod-sample-lut',
      title: 'Warm Tungsten Cinema LUT Pack',
      category: 'Color & LUTs',
      shortDescription:
        'Editable sample digital product showcase for cinematic amber highlights and rich obsidian shadows.',
      fullDescription:
        'This is an editable sample catalog item. Manage product titles, descriptions, preview galleries, pricing notes, external links, or inquiry labels directly from the Admin Dashboard.',
      coverImage: '',
      previewImages: [],
      priceText: 'Inquiry / Custom License',
      externalUrl: '',
      inquiryLabel: 'Inquire About This Product',
      featured: true,
      published: true,
      order: 1,
      isSample: true,
    },
    {
      id: 'prod-sample-preset',
      title: 'Editorial Portrait Color Profiles',
      category: 'Photography Presets',
      shortDescription:
        'Editable sample preset collection designed for studio portraits, dramatic rim light, and clean skin rendering.',
      fullDescription:
        'This is an editable sample catalog item. Replace it with your own digital downloads, prints, design kits, or creative products in the Admin Dashboard.',
      coverImage: '',
      previewImages: [],
      priceText: 'Editable Price Note',
      externalUrl: '',
      inquiryLabel: 'Request Product Details',
      featured: false,
      published: true,
      order: 2,
      isSample: true,
    },
  ],
  gallery: [],
  process: [
    {
      id: 'proc-01',
      number: '01',
      title: 'Discover',
      description: 'Understanding the story, audience, mood, and practical goals behind every visual brief.',
      order: 1,
    },
    {
      id: 'proc-02',
      number: '02',
      title: 'Conceptualize',
      description: 'Shaping visual direction, lighting references, framing notes, and design structure.',
      order: 2,
    },
    {
      id: 'proc-03',
      number: '03',
      title: 'Create',
      description: 'Capturing frames on set or crafting design compositions with focused execution.',
      order: 3,
    },
    {
      id: 'proc-04',
      number: '04',
      title: 'Refine',
      description: 'Color grading, editing, retouching, and typographic polishing until every detail holds.',
      order: 4,
    },
    {
      id: 'proc-05',
      number: '05',
      title: 'Deliver',
      description: 'Exporting crisp, calibrated masters ready for cinema, web, social, or print.',
      order: 5,
    },
  ],
  testimonials: [],
  contact: {
    heading: 'Have a project in mind?',
    subheading: "Let's create something meaningful together.",
    phone: '01859582916',
    email: 'mdestiakhasan94@gamil.com',
    location: '',
    collaborateNote:
      'Available for cinematography direction, portrait and event photography, and graphic design commissions.',
  },
  socialLinks: [
    {
      id: 'soc-facebook',
      platform: 'Facebook',
      label: 'Facebook',
      url: 'https://web.facebook.com/mdestik.hasan',
      visible: true,
      order: 1,
    },
    {
      id: 'soc-instagram',
      platform: 'Instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/mdestiakhasan9',
      visible: true,
      order: 2,
    },
    {
      id: 'soc-threads',
      platform: 'Threads',
      label: 'Threads',
      url: 'https://www.instagram.com/mdestiakhasan9',
      visible: true,
      order: 3,
    },
    { id: 'soc-youtube', platform: 'YouTube', label: 'YouTube', url: '', visible: false, order: 4 },
    { id: 'soc-behance', platform: 'Behance', label: 'Behance', url: '', visible: false, order: 5 },
    { id: 'soc-linkedin', platform: 'LinkedIn', label: 'LinkedIn', url: '', visible: false, order: 6 },
  ],
  website: {
    seoTitle: 'Estiak Hasan — Cinematographer, Photographer & Designer',
    seoDescription:
      'Explore the portfolio of Estiak Hasan—cinematographer, photographer & graphic designer crafting visual stories, portraits, and brand visuals. Book today.',
    ogImage: 'assets/aistudio/Cinematic_Orange-Lit_Photographer_Portrait_5c5d4b68.png',
    canonicalUrl: '',
    showPreloader: true,
    showProductsSection: true,
    showProcessSection: true,
    showTestimonialsSection: true,
    footerTagline: 'CINEMATOGRAPHER · PHOTOGRAPHER · GRAPHIC DESIGNER',
  },
};

export async function loadPublishedPortfolioData(): Promise<PortfolioData> {
  try {
    const url = resolveAssetUrl('data/portfolio.json', import.meta.env.BASE_URL || './');
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) {
      return DEFAULT_PORTFOLIO_DATA;
    }
    const parsed = (await res.json()) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile || {}) },
      about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about || {}) },
      services: Array.isArray(parsed.services) ? parsed.services : DEFAULT_PORTFOLIO_DATA.services,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO_DATA.projects,
      products: Array.isArray(parsed.products) ? parsed.products : DEFAULT_PORTFOLIO_DATA.products,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : DEFAULT_PORTFOLIO_DATA.gallery,
      process: Array.isArray(parsed.process) ? parsed.process : DEFAULT_PORTFOLIO_DATA.process,
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : DEFAULT_PORTFOLIO_DATA.testimonials,
      contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
      socialLinks: Array.isArray(parsed.socialLinks)
        ? parsed.socialLinks
        : DEFAULT_PORTFOLIO_DATA.socialLinks,
      website: { ...DEFAULT_PORTFOLIO_DATA.website, ...(parsed.website || {}) },
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}
