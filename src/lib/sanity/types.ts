import type { PortableTextBlock } from '@portabletext/react';

// English is optional in the Studio: read these with localize(), which falls back to French.
export interface LocalizedString {
  fr?: string;
  en?: string;
}

export type LocalizedText = LocalizedString;

export interface LocalizedRichText {
  fr?: PortableTextBlock[];
  en?: PortableTextBlock[];
}

export interface SanityImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  alt?: string;
}

export interface SanitySlug {
  _type: 'slug';
  current: string;
}

export interface SeoFields {
  metaTitle?: LocalizedString;
  metaDescription?: LocalizedString;
}

export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'youtube' | 'twitter';
  url: string;
}

export interface SiteSettings {
  _id: string;
  _type: 'siteSettings';
  clubName: string;
  tagline?: LocalizedString;
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  socialLinks?: SocialLink[];
  webcamUrl?: string;
  weglideUrl?: string;
  aerodromeCoordinates?: {
    lat: number;
    lng: number;
  };
  heroSlides?: HeroSlide[];
  statsYear?: number;
  membersCount?: number;
  flightHours?: number;
  glidersCount?: number;
  foundedYear?: number;
  kmFlown?: number;
  licensedPilots?: number;
  pricingIntro?: LocalizedRichText;
  pricingTable?: SanityImage;
  pricingMembership?: LocalizedRichText;
  pricingTraining?: LocalizedRichText;
  pricingAdvanced?: LocalizedRichText;
  joinText?: LocalizedText;
  discoveryText?: LocalizedText;
  bookingText?: LocalizedText;
  pageHeroes?: Partial<Record<PageHeroKey, SanityImage>>;
  paymentUrl?: string;
  usefulLinks?: UsefulLink[];
  legalName?: string;
  legalAddress?: string;
  legalId?: string;
  publicationDirector?: string;
  ffvpNumber?: string;
  showWebcamPage?: boolean;
  showGalleryPage?: boolean;
}

/** Pages whose header photo can be set in Studio → Réglages du site → Photos d’en-tête. */
export type PageHeroKey =
  | 'club'
  | 'gliders'
  | 'join'
  | 'discover'
  | 'pricing'
  | 'history'
  | 'news'
  | 'stories'
  | 'gallery'
  | 'webcam'
  | 'links'
  | 'contact'
  | 'legal';

export interface JoinPage {
  intro?: LocalizedRichText;
  table?: SanityImage;
  membership?: LocalizedRichText;
  training?: LocalizedRichText;
  advanced?: LocalizedRichText;
  /** « Je découvre », « J’apprends à piloter », « Je suis breveté ou activité à la carte » */
  discover?: LocalizedRichText;
  learn?: LocalizedRichText;
  licensed?: LocalizedRichText;
  how?: LocalizedRichText;
}

export interface FaqItem {
  _key: string;
  question?: LocalizedString;
  answer?: LocalizedRichText;
}

export interface DiscoverPage {
  flights?: LocalizedRichText;
  booking?: LocalizedRichText;
  faq?: FaqItem[];
}

export interface HeroSlide {
  _key: string;
  image?: SanityImage;
  title?: LocalizedString;
  subtitle?: LocalizedString;
}

export type LinkGroup = 'institutions' | 'flight-prep' | 'weather' | 'competitions' | 'accommodation' | 'community';

export interface UsefulLink {
  _key: string;
  label?: LocalizedString;
  url: string;
  group?: LinkGroup;
}

export interface Page {
  _id: string;
  _type: 'page';
  title: LocalizedString;
  slug: SanitySlug;
  hero?: SanityImage;
  body?: LocalizedRichText;
  seo?: SeoFields;
}

export interface Category {
  _id: string;
  _type: 'category';
  title: LocalizedString;
  slug: SanitySlug;
}

export interface Article {
  _id: string;
  _type: 'article';
  title: LocalizedString;
  slug: SanitySlug;
  publishedAt: string;
  author?: string;
  category?: Category;
  featuredImage?: SanityImage;
  excerpt?: LocalizedText;
  body?: LocalizedRichText;
  seo?: SeoFields;
}

export interface AircraftSpecs {
  wingspan?: string;
  glideRatio?: string;
  seats?: number;
  year?: number;
  maxWeight?: string;
}

export type AircraftCategory = 'biplace-ecole' | 'biplace-perf' | 'handiplaneur' | 'monoplace-debut' | 'monoplace-perf' | 'remorqueur';

export interface Aircraft {
  _id: string;
  _type: 'aircraft';
  name: string;
  registration?: string;
  callsign?: string;
  category?: AircraftCategory;
  manufacturer?: string;
  photo?: SanityImage;
  specs?: AircraftSpecs;
  instrumentation?: string;
  description?: LocalizedText;
  sortOrder?: number;
}

export interface GalleryImage {
  _id: string;
  _type: 'galleryImage';
  image: SanityImage;
  caption?: LocalizedString;
  tags?: string[];
  date?: string;
}

export interface ClubEvent {
  _id: string;
  _type: 'event';
  title?: LocalizedString;
  startDate: string;
  endDate?: string;
  location?: string;
  description?: LocalizedText;
  image?: SanityImage;
}

export type TariffOffer =
  | 'cotisation'
  | 'participation-annuelle'
  | 'participation-journaliere'
  | 'elicense-ffvp'
  | 'forfait-20h'
  | 'forfait-illimite'
  | 'heures-10h'
  | 'heure-monoplace'
  | 'heure-biplace'
  | 'treuillee'
  | 'remorque'
  | 'pack-formation'
  | 'pack-complement-formation'
  | 'vol-initiation';

/** Headings of the price list (« Je découvre », « J’apprends à piloter », « Je suis breveté ou activité à la carte »). */
export type PriceGroup = 'discover' | 'learn' | 'licensed';

export type AgeCategory = 'under25' | 'over25' | 'under18' | 'adult' | 'all';

export interface Tariff {
  _id: string;
  _type: 'tariff';
  offer: TariffOffer;
  ageCategory?: AgeCategory;
  /** Heading chosen in the Studio; empty = the usual heading of the offer. */
  group?: PriceGroup;
  amount: number;
  details?: LocalizedString;
  sortOrder?: number;
}

export interface Partner {
  _id: string;
  name: string;
  logo?: SanityImage;
  url?: string;
  sortOrder?: number;
}

export interface PricingScenarioLine {
  _key: string;
  offer: TariffOffer;
  quantity?: number;
}

export interface PricingScenario {
  _key: string;
  name?: LocalizedString;
  description?: LocalizedText;
  lines?: PricingScenarioLine[];
}

export interface PricingPage {
  intro?: LocalizedRichText;
  /** URL and size (bytes) of the official price sheet, read from the uploaded file. */
  officialSheetUrl?: string;
  officialSheetSize?: number;
  scenarios?: PricingScenario[];
  notes?: LocalizedRichText;
}

export type ClubSection = 'presentation' | 'platform' | 'activities' | 'training' | 'campaign' | 'competition' | 'disability';

export interface ClubPage {
  _id: string;
  _type: 'clubPage';
  section: ClubSection;
  title?: LocalizedString;
  intro?: LocalizedText;
  mainImage?: SanityImage;
  body?: LocalizedRichText;
  diagram?: SanityImage;
  sortOrder?: number;
}

export interface Anecdote {
  _key: string;
  title?: LocalizedString;
  text?: LocalizedText;
}

export interface ClubHistory {
  _id: string;
  _type: 'clubHistory';
  title?: LocalizedString;
  intro?: LocalizedText;
  body?: LocalizedRichText;
  anecdotes?: Anecdote[];
}

export interface FlightStory {
  _id: string;
  _type: 'flightStory';
  title?: LocalizedString;
  slug?: SanitySlug;
  flightDate?: string;
  weglideUrl?: string;
  aircraft?: string;
  image?: SanityImage;
  excerpt?: LocalizedText;
  body?: LocalizedRichText;
  anecdotes?: Anecdote[];
}
