import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { LawDocument } from "../../../../config/types";

interface LibraryState {
  documents: LawDocument[];
  isLoading: boolean;
  error: string | null;
}

const initialState: LibraryState = {
  documents: [],
  isLoading: false,
  error: null,
};

const librarySlice = createSlice({
  name: "Library",
  initialState,
  reducers: {
    setDocuments: (state, action: PayloadAction<LawDocument[]>) => {
      state.documents = action.payload;
    },
    setLibraryLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setLibraryError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearLibrary: (state) => {
      state.documents = [];
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const {
  setDocuments,
  setLibraryLoading,
  setLibraryError,
  clearLibrary,
} = librarySlice.actions;

export default librarySlice.reducer;
