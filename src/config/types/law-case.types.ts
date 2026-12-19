import type { Country } from "./country.types";
import type { LawSource } from "./law-source.types";

export type LawCaseType =
  | "real_case"
  | "hypothetical_example"
  | "practical_scenario";

export interface LawCase {
  id: string;
  title: string;
  description: string;
  content: string;

  type: LawCaseType;

  country: Country;
  relatedDocuments: string[];
  sources: LawSource[];

  createdAt: string;
  lastUpdatedAt?: string;
};