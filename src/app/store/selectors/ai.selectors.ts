import type { RootState } from "../store";

export const selectAIConversation = (state: RootState) =>
  state.ai.conversation;

export const selectAIMessages = (state: RootState) =>
  state.ai.conversation?.messages ?? [];

export const selectAILoading = (state: RootState) =>
  state.ai.isLoading;

export const selectAIError = (state: RootState) =>
  state.ai.error;