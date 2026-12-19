import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AIConversation, AIMessage } from "../../../../config/types";

interface AIState {
  conversation: AIConversation | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AIState = {
  conversation: null,
  isLoading: false,
  error: null,
};

const aiSlice = createSlice({
  name: "ai",
  initialState,
  reducers: {
    setConversation: (state, action: PayloadAction<AIConversation | null>) => {
      state.conversation = action.payload;
    },
    addMessage: (state, action: PayloadAction<AIMessage>) => {
      if (state.conversation) {
        state.conversation.messages.push(action.payload);
        state.conversation.updatedAt = action.payload.createdAt;
      }
    },
    setAILoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setAIError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearConversation: (state) => {
      state.conversation = null;
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const {
  setConversation,
  addMessage,
  setAILoading,
  setAIError,
  clearConversation,
} = aiSlice.actions;

export default aiSlice.reducer;
