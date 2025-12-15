
import { createSlice } from "@reduxjs/toolkit";

const roomSlice = createSlice({
  name: "rooms",
  initialState: {
    rooms: [
      { id: 1, name: "Deluxe Room", price: 2500 },
      { id: 2, name: "Premium Room", price: 4000 },
      { id: 3, name: "Suite Room", price: 6500 }
    ]
  },
  reducers: {}
});

export default roomSlice.reducer;
