import type { RootState } from "../store";

export const selectDocuments = (state: RootState) =>
  state.library.documents;

export const selectLibraryLoading = (state: RootState) =>
  state.library.isLoading;

export const selectLibraryError = (state: RootState) =>
  state.library.error;