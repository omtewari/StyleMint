import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Thunk to fetch all products
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, thunkAPI) => {
    try {
      const res = await fetch('http://localhost:8080/api/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      return await res.json();
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

// Thunk to fetch a product by ID
export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id, thunkAPI) => {
    try {
      const res = await fetch(`http://localhost:8080/api/products/${id}`);
      if (!res.ok) throw new Error('Failed to fetch product');
      return await res.json();
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);
export const searchProducts = createAsyncThunk(
  'products/searchProducts',
  async (query, thunkAPI) => {
    try {
      const res = await fetch(`http://localhost:8080/api/products/search?q=${query}`);
      const data = await res.json();
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue('Search failed');
    }
  }
);

// Initial state
const initialState = {
  data: [],
  filteredProducts: [],         
  selected: null,     
  loading: false,
  error: null,
};

// Create the slice
const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearSelectedProduct(state) {
      state.selected = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // All products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Single product
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.selected = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
       
      //SEARCH
      .addCase(searchProducts.pending, (state) => {
      state.loading = true;
    })
    .addCase(searchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.filteredProducts = action.payload;
    })
    .addCase(searchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  }
});

// Export actions and reducer
export const { clearSelectedProduct } = productSlice.actions;
export default productSlice.reducer;
