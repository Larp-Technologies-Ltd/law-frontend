import type { Country } from "./country.types";
import type { LawCategory } from "./law-category.types";
import type { LawSource } from "./law-source.types";

export type LawMaterialType =
  | "law"
  | "regulation"
  | "court_decision"
  | "legal_article"
  | "legal_guide"
  | "case_study"
  | "example"
  | "other";

export interface LawDocument {
  id: string;
  title: string;
  description?: string;
  content?: string;

  type: LawMaterialType;

  country: Country;
  category: LawCategory;
  sources: LawSource[];

  publishedAt?: string;
  effectiveFrom?: string;
  effectiveUntil?: string;
  lastUpdatedAt?: string;
  validAsOf?: string;
};