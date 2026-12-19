import type { RootState } from "../store";

export const selectSelectedCountry = (state: RootState) =>
  state.country.selectedCountry;
