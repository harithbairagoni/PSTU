export interface UniversityInfo {
  name: string;
  officialTitle: string;
  teluguName: string;
  teluguOfficialTitle: string;
  acronym: string;
  established: string;
  address: string;
  registrarPhone: string;
  mailLoginUrl: string;
  admissionPortalUrl: string;
  websiteUrl: string;
  logo: string;
  logoAlt: string;
  stats: Array<{ label: string; value: string; detail: string }>;
}

export interface HeroSlide {
  id: string;
  image: string;
  kicker: string;
  title: string;
  telugu: string;
  subtitle: string;
}

export interface FlashNewsItem {
  id: string;
  badge: string;
  title: string;
  date: string;
  href: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  teluguRole: string;
  image: string;
  excerpt: string;
  fullMessage: string[];
}

export interface ScheduleItem {
  id: string;
  title: string;
  year: string;
  date: string;
  type: string;
  href: string;
}

export type ScheduleTab = 'news' | 'notifications' | 'circular' | 'downloads';

export interface Campus {
  id: string;
  name: string;
  peetham: string;
  telugu: string;
  image: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface School {
  code: string;
  name: string;
  campus: string;
  departments: string[];
}

export interface Programme {
  name: string;
  level: string;
  campus: string;
  school: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
}

export interface OverviewPayload {
  university: UniversityInfo;
  heroSlides: HeroSlide[];
  flashNews: FlashNewsItem[];
  leadership: Leader[];
  about: {
    profile: string;
    vision: string;
    mission: string[];
  };
  importantLinks: Array<{ label: string; href: string; tag: string }>;
  quickLinks: Array<{ label: string; href: string; description: string }>;
  governanceLinks: Array<{ label: string; href: string }>;
  banners: {
    cde: string;
    antiRagging: string;
  };
}

export interface SearchResult {
  type: string;
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
}
