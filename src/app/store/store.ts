import { configureStore } from "@reduxjs/toolkit";

import countryReducer from "./slices/country/country.slice";
import libraryReducer from "./slices/library/library.slice";
import aiReducer from "./slices/ai/ai.slice";

export const store = configureStore({
  reducer: {
    country: countryReducer,
    library: libraryReducer,
    ai: aiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;