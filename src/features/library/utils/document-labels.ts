import type { LawMaterialType } from "../../../config/types";

export const materialTypes: LawMaterialType[] = [
  "law",
  "regulation",
  "court_decision",
  "legal_article",
  "legal_guide",
  "case_study",
  "example",
  "other",
];

export const materialTypeLabels: Record<LawMaterialType, string> = {
  law: "Law",
  regulation: "Regulation",
  court_decision: "Court decision",
  legal_article: "Legal article",
  legal_guide: "Legal guide",
  case_study: "Case study",
  example: "Example",
  other: "Other",
};