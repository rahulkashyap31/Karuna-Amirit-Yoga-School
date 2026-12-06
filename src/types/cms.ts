export type CourseCategoryKey =
  | 'teacher-training'
  | 'therapy'
  | 'hybrid-online'
  | 'specialized'
  | 'retreats';

export interface CurriculumModule {
  id: string;
  title: string;
  hours?: string;
  description: string;
  topics: string[];
}

export interface ScheduleSlot {
  time: string;
  activity: string;
  description: string;
}

export interface BatchDate {
  id: string;
  dates: string;
  seatsLeft: number;
  status: 'Open' | 'Filling Fast' | 'Waitlist' | 'Closed';
  format?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  deposit: string;
  badge?: string;
  features: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CourseProgram {
  id: string;
  slug: string;
  category: CourseCategoryKey;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  duration: string;
  level: string;
  certification: string;
  location: string;
  heroImage: string;
  summary: string;
  overview: string[];
  highlights: { title: string; description: string }[];
  curriculum: CurriculumModule[];
  schedule: ScheduleSlot[];
  batches: BatchDate[];
  pricing: PricingTier[];
  included: string[];
  notIncluded: string[];
  faqs: FAQItem[];
  featured: boolean;
  status: 'published' | 'draft';
  sortOrder: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  readTime: string;
  publishedAt: string;
  featuredImage: string;
  excerpt: string;
  content: string[];
  tags: string[];
  status: 'published' | 'draft';
}

export interface TeacherProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  sortOrder: number;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  program: string;
  rating: number;
  quote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface StudentRecord {
  id: string;
  rollNumber: string;
  name: string;
  email: string;
  phone: string;
  courseId: string;
  courseTitle: string;
  batchLabel: string;
  qrToken: string;
  status: 'active' | 'graduated' | 'paused';
  createdAt: string;
}

export interface AttendanceSession {
  id: string;
  courseId: string;
  courseTitle: string;
  sessionName: string;
  sessionDate: string;
  instructor: string;
  token: string;
  isActive: boolean;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  courseId: string;
  sessionDate: string;
  status: 'present' | 'late' | 'excused';
  method: 'qr_mobile' | 'qr_scanner' | 'manual';
  checkedInAt: string;
  deviceInfo?: string;
}

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  courseTitle: string;
  accommodation: string;
  batchDate: string;
  message: string;
  status: 'new' | 'contacted' | 'enrolled';
  createdAt: string;
}

export interface SiteSettings {
  schoolName: string;
  tagline: string;
  locationBadge: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  address: string;
  instagramUrl: string;
  youtubeUrl: string;
  primaryColor: string;
  accentColor: string;
  heroAnnouncement: string;
  footerAbout: string;
  showDeveloperPopup: boolean;
  developerName: string;
  developerGithub: string;
  developerPhone: string;
  adminUsername: string;
  adminPassword: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}

export interface HomePageContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  stats: { value: string; label: string }[];
  philosophyEyebrow: string;
  philosophyTitle: string;
  philosophyBody: string;
  philosophyImage: string;
  pillars: { title: string; subtitle: string; description: string }[];
  ctaBannerTitle: string;
  ctaBannerSubtitle: string;
}

export interface AboutPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  storyTitle: string;
  storyParagraphs: string[];
  lineageTitle: string;
  lineageQuote: string;
  lineageDescription: string;
  campusHighlights: { title: string; description: string }[];
}

export interface ContactPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  campusHours: string;
  nearestAirport: string;
  nearestRailway: string;
  mapEmbedNote: string;
}

export interface MegaMenuConfig {
  teacherTrainingPromoTitle: string;
  teacherTrainingPromoDesc: string;
  therapyPromoTitle: string;
  therapyPromoDesc: string;
  hybridPromoTitle: string;
  hybridPromoDesc: string;
  specializedPromoTitle: string;
  specializedPromoDesc: string;
  retreatsPromoTitle: string;
  retreatsPromoDesc: string;
}

export interface CMSDatabase {
  settings: SiteSettings;
  home: HomePageContent;
  about: AboutPageContent;
  contact: ContactPageContent;
  megaMenu: MegaMenuConfig;
  courses: CourseProgram[];
  blogs: BlogPost[];
  teachers: TeacherProfile[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  students: StudentRecord[];
  attendanceSessions: AttendanceSession[];
  attendanceRecords: AttendanceRecord[];
  inquiries: InquiryRecord[];
  lastUpdated: string;
}
