import type { LawSource } from "./law-source.types";

export type AIMessageRole = "user" | "assistant" | "system";

export type AIMessageStatus = "pending" | "success" | "error";

export interface AIMessageSource {
  source: LawSource;
  origin: "internal_database" | "web_search";
};

export interface AIMessage {
  id: string;
  role: AIMessageRole;
  content: string;
  status: AIMessageStatus;
  sources?: AIMessageSource[];
  createdAt: string;
};

export interface AIConversation {
  id: string;
  countryCode: string;
  messages: AIMessage[];
  createdAt: string;
  updatedAt: string;
};
