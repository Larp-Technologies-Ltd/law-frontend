export type LawSourceType =
  | "government_portal"
  | "official_registry"
  | "court_website"
  | "legal_database"
  | "academic_publication"
  | "news_website"
  | "other";

export type LawSourceOrigin =
  | "internal_database"
  | "web_search";

export interface LawSource {
  id: string;
  title: string;
  url: string;
  type: LawSourceType;
  publisher?: string;
  publishedAt?: string;
  accessedAt?: string;
};