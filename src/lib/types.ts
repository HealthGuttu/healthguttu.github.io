export type Lang = "en" | "kn";
export const LANGS: Lang[] = ["en", "kn"];
export const isLang = (v: string): v is Lang => v === "en" || v === "kn";

export type Bi = { en: string; kn: string };

export interface ArticleLang {
  title: string;
  excerpt: string;
  body: string; // Markdown
  metaTitle: string;
  metaDescription: string;
  /** Editorially verified and cleared for publishing. Nothing is shown in a language until this is true. */
  ready: boolean;
}

export interface Reference {
  title: string;
  publisher: string;
  url: string;
  year?: string;
}

export interface Article {
  id: string;
  slug: string;
  status: "draft" | "published";
  /** If set and in the future, a published article stays hidden until then (scheduling). */
  publishAt: string;
  publishedAt: string; // YYYY-MM-DD shown on the page
  category: string; // category slug
  host: string; // host id
  image: string; // optional featured illustration (url); falls back to host art
  authorName: string;
  /** Only displayed when verified === true. Never invent reviewers. */
  reviewer: { name: string; credential: string; verified: boolean };
  lastReviewedAt: string; // only shown when reviewer.verified
  evidenceLevel: "established" | "emerging";
  featured: boolean;
  popular: boolean;
  references: Reference[];
  relatedVideoIds: string[];
  relatedArticleSlugs: string[];
  en: ArticleLang;
  kn: ArticleLang;
}

export interface Category {
  id: string;
  slug: string;
  order: number;
  color: "teal" | "turq" | "leaf" | "forest" | "ink" | "sun";
  icon: string;
  host: string;
  name: Bi;
  description: Bi;
}

export interface Host {
  id: string;
  order: number;
  placeholder: boolean;
  name: Bi;
  role: Bi;
  intro: Bi;
  bubble: Bi;
  image: string;
  imageAlt: string;
  face: string;
  accent: "teal" | "turq" | "leaf" | "forest" | "sun";
  topics: string[]; // category slugs
}

export interface Video {
  id: string; // YouTube video id
  title: string;
  description: string;
  type: "short" | "long";
  language: "en" | "kn" | "unset";
  category: string;
  featured: boolean;
  publishedAt: string; // ISO
  durationSec: number;
  relatedArticleSlugs: string[];
  source: "manual" | "youtube-api";
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface Settings {
  siteUrl: string;
  social: { youtube: string; instagram: string; facebook: string };
  contactEmail: string;
  /** Optional free form-backend URL (e.g. Formspree). Without it the form opens the visitor's email app. */
  contactFormEndpoint?: string;
  ga4Id: string;
  searchConsoleToken: string;
  featuredArticleSlugs: string[];
  featuredVideoIds: string[];
  seo: { titleTemplate: Bi; defaultDescription: Bi };
  disclaimer: Bi;
}

export type CollectionName = "articles" | "videos" | "categories" | "hosts";
