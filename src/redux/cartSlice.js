
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: []
  },
  reducers: {
    addToCart: (state, action) => {
      state.items.push({ ...action.payload, nights: 1 });
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    updateNights: (state, action) => {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) item.nights = action.payload.nights;
    }
  }
});

export const { addToCart, removeFromCart, updateNights } = cartSlice.actions;
export default cartSlice.reducer;
