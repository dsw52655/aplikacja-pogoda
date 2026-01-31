import { createSlice } from "@reduxjs/toolkit";

const saved = JSON.parse(localStorage.getItem("ulubione") || "[]");

const slice = createSlice({
  name: "ulubione",
  initialState: { ids: saved },
  reducers: {
    przelaczUlubione(state, action) {
      const id = action.payload;
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter(x => x !== id);
      } else {
        state.ids.push(id);
      }
      localStorage.setItem("ulubione", JSON.stringify(state.ids));
    }
  }
});

export const { przelaczUlubione } = slice.actions;
export default slice.reducer;
