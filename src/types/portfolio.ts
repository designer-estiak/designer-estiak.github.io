export type ProjectCategory = 'Cinematography' | 'Photography' | 'Graphic Design';

export interface ProfileSettings {
  brandName: string;
  firstName: string;
  fullName: string;
  availabilityText: string;
  professions: string[];
  heroIntro: string;
  heroImage: string;
  heroImageAlt: string;
}

export interface AboutSettings {
  heading: string;
  intro: string;
  philosophy: string;
  approach: string;
  expertise: string[];
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  coverImage: string;
  order: number;
  published: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  videoUrl: string;
  role: string;
  featured: boolean;
  published: boolean;
  order: number;
  isSample?: boolean;
}

export interface PortfolioProduct {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  previewImages: string[];
  priceText: string;
  externalUrl: string;
  inquiryLabel: string;
  featured: boolean;
  published: boolean;
  order: number;
  isSample?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: ProjectCategory;
  imageUrl: string;
  caption: string;
  published: boolean;
  order: number;
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  order: number;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  text: string;
  clientImage: string;
  projectRef: string;
  published: boolean;
  order: number;
}

export interface ContactSettings {
  heading: string;
  subheading: string;
  phone: string;
  email: string;
  location: string;
  collaborateNote: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  visible: boolean;
  order: number;
}

export interface WebsiteSettings {
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  canonicalUrl: string;
  showPreloader: boolean;
  showProductsSection: boolean;
  showProcessSection: boolean;
  showTestimonialsSection: boolean;
  footerTagline: string;
}

export interface PortfolioData {
  version: number;
  updatedAt: string;
  profile: ProfileSettings;
  about: AboutSettings;
  services: ServiceItem[];
  projects: PortfolioProject[];
  products: PortfolioProduct[];
  gallery: GalleryItem[];
  process: ProcessStep[];
  testimonials: TestimonialItem[];
  contact: ContactSettings;
  socialLinks: SocialLink[];
  website: WebsiteSettings;
}

export interface GitHubConfig {
  owner: string;
  repo: string;
  branch: string;
  dataPath: string;
  uploadsDir: string;
}

export interface GitHubRepoInfo {
  fullName: string;
  defaultBranch: string;
  private: boolean;
  permissions?: {
    push?: boolean;
    pull?: boolean;
    admin?: boolean;
  };
  htmlUrl: string;
}
