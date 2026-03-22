export interface Program {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  targetAudience: string;
  trainingContent: string[];
  expectedResults: string;
  recommendedFrequency: string;
  duration: string;
  image: string;
}

export interface Trainer {
  id: string;
  name: string;
  nameEn: string;
  role: string;
  locationId: string;
  certifications: string[];
  specialties: string[];
  message: string;
  image: string;
  experience: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  access: string;
  nearestStation: string;
  facilities: string[];
  images: string[];
  mapEmbedUrl?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  type: "monthly" | "ticket" | "trial";
  price: number;
  priceLabel: string;
  features: string[];
  recommended: boolean;
  targetAudience: string;
  note?: string;
}

export interface BeforeAfterCase {
  id: string;
  nickname: string;
  age: string;
  gender: string;
  program: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
  comment: string;
  metrics: {
    weightBefore?: string;
    weightAfter?: string;
    bodyFatBefore?: string;
    bodyFatAfter?: string;
  };
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  email: string;
  phone: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface TabItem {
  id: string;
  label: string;
}

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

export interface TrialFormData {
  lastName: string;
  firstName: string;
  lastNameKana: string;
  firstNameKana: string;
  email: string;
  phone: string;
  locationId: string;
  preferredDate1: string;
  preferredDate2?: string;
  goals?: string;
  interestedPrograms?: string[];
  privacyAgreed: boolean;
}
