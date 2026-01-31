import { configureStore } from "@reduxjs/toolkit";
import ustawieniaReducer from "./ustawieniaSlice";
import ulubioneReducer from "./ulubioneSlice";

export const store = configureStore({
  reducer: {
    ustawienia: ustawieniaReducer,
    ulubione: ulubioneReducer
  }
});
