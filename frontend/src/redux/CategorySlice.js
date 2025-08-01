// redux/CategorySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchCategoryProducts = createAsyncThunk(
  "category/fetchProducts",
  async ({ category, brand }) => {
    let url = `http://localhost:8080/api/products/category/${category}`;
    if (brand && brand !== "All") {
      url += `?brand=${encodeURIComponent(brand)}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch category products");
    }
    const data = await response.json();
    return data;
  }
);

const categorySlice = createSlice({
  name: "category",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategoryProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategoryProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default categorySlice.reducer;
