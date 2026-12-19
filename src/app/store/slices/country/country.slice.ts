import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Country } from "../../../../config/types";

interface CountryState {
  selectedCountry: Country | null;
}

const initialState: CountryState = {
  selectedCountry: null,
};

const countrySlice = createSlice({
  name: "country",
  initialState,
  reducers: {
    setSelectedCountry: (state, action: PayloadAction<Country | null>) => {
      state.selectedCountry = action.payload;
    },
    clearSelectedCountry: (state) => {
      state.selectedCountry = null;
    },
  },
});

export const { setSelectedCountry, clearSelectedCountry } =
  countrySlice.actions;

export default countrySlice.reducer;
