import type { Country, LawCategory, LawDocument } from "../../../config/types";

const ukraine: Country = {
  id: "1",
  code: "UA",
  name: "Ukraine",
  nativeName: "Україна",
  officialLanguage: "uk",
};

const unitedStates: Country = {
  id: "2",
  code: "US",
  name: "United States",
  nativeName: "United States",
  officialLanguage: "en",
};

const cybersecurity: LawCategory = {
  id: "1",
  name: "Cybersecurity",
};

const dataProtection: LawCategory = {
  id: "2",
  name: "Data Protection",
};

const criticalInfrastructure: LawCategory = {
  id: "3",
  name: "Critical Infrastructure",
};

const mockDocuments: LawDocument[] = [
  {
    id: "1",
    title: "On the Basic Principles of Ensuring Cybersecurity of Ukraine",
    description:
      "Ukrainian legislation establishing the legal foundations of national cybersecurity.",
    type: "law",
    country: ukraine,
    category: cybersecurity,
    sources: [],
  },
  {
    id: "2",
    title: "On Personal Data Protection",
    description:
      "Legal framework for the protection and processing of personal data in Ukraine.",
    type: "law",
    country: ukraine,
    category: dataProtection,
    sources: [],
  },
  {
    id: "3",
    title: "On Critical Infrastructure",
    description:
      "Legal framework concerning the protection and resilience of critical infrastructure.",
    type: "law",
    country: ukraine,
    category: criticalInfrastructure,
    sources: [],
  },
  {
    id: "4",
    title: "Cybersecurity Information Sharing Act of 2015",
    description:
      "United States legislation concerning cybersecurity information sharing.",
    type: "law",
    country: unitedStates,
    category: cybersecurity,
    sources: [],
  },
];

export { mockDocuments };