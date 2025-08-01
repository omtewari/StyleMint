import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// 🧨 Fetch wishlist from backend
export const fetchWishlist = createAsyncThunk(
  'wishlist/fetchWishlist',
  async (userId, thunkAPI) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/wishlist/${userId}`);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Failed to fetch wishlist");
    }
  }
);

// 💖 Add item to wishlist
export const addToWishlist = createAsyncThunk(
  'wishlist/addToWishlist',
  async ({ userId, product }, thunkAPI) => {
    try {
      const res = await axios.post(`http://localhost:8080/api/wishlist/${userId}`, { product });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Failed to add item to wishlist");
    }
  }
);

//  Remove item from wishlist
export const removeFromWishlist = createAsyncThunk(
  'wishlist/removeFromWishlist',
  async ({ userId, itemId }, thunkAPI) => {
    try {
      const res = await axios.delete(`http://localhost:8080/api/wishlist/${userId}/${itemId}`);
      return itemId;
    } catch (err) {
      return thunkAPI.rejectWithValue("Failed to remove item from wishlist");
    }
  }
);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearWishlist: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item._id !== action.payload);
      });
  },
});

export const { clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
