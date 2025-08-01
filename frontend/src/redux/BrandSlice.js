import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Thunk to fetch products by brand
export const fetchProductsByBrand = createAsyncThunk(
  'brand/fetchProductsByBrand',
  async (brand, thunkAPI) => {
    try {
      const res = await fetch(`http://localhost:8080/api/products/brand/${brand}`);
      if (!res.ok) throw new Error('Failed to fetch brand products');
      return await res.json();
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const brandSlice = createSlice({
  name: 'brand',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsByBrand.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.items = [];
      })
      .addCase(fetchProductsByBrand.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProductsByBrand.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default brandSlice.reducer;
