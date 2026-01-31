import { createSlice } from "@reduxjs/toolkit";

const initial = {
  jednostka: localStorage.getItem("jednostka") || "C",
  motyw: localStorage.getItem("motyw") || "dark"
};

const slice = createSlice({
  name: "ustawienia",
  initialState: initial,
  reducers: {
    ustawJednostke(state, action) {
      state.jednostka = action.payload;
      localStorage.setItem("jednostka", action.payload);
    },
    ustawMotyw(state, action) {
      state.motyw = action.payload;
      localStorage.setItem("motyw", action.payload);
    },
    przelaczMotyw(state) {
      state.motyw = state.motyw === "dark" ? "light" : "dark";
      localStorage.setItem("motyw", state.motyw);
    }
  }
});

export const { ustawJednostke, ustawMotyw, przelaczMotyw } = slice.actions;
export default slice.reducer;
