import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ========== ASYNC THUNKS ==========

// Fetch cart from backend
export const fetchCart = createAsyncThunk("cart/fetchCart", async (userId, thunkAPI) => {
  try {
    const res = await axios.get(`http://localhost:8080/api/cart/${userId}`);
    return res.data ?? [];
  } catch (error) {
    console.error("Fetch Cart Error:", error);
    return thunkAPI.rejectWithValue("Failed to fetch cart");
  }
});

// Add item to cart
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, productId, quantity, size }, thunkAPI) => {
    try {
      const res = await axios.post(`http://localhost:8080/api/cart/${userId}`, {
        productId,
        quantity,
        size,
      });
      console.log("Add to Cart Response:", res.data);
      return res.data ?? [];
    } catch (error) {
      console.error("Add to Cart Error:", error);
      return thunkAPI.rejectWithValue("Failed to add item to cart");
    }
  }
);

// Update cart item quantity
export const updateCartItem = createAsyncThunk(
  "cart/updateCartItem",
  async ({ userId, itemId, quantity }, thunkAPI) => {
    try {
      await axios.put(`http://localhost:8080/api/cart/${userId}/${itemId}`, {
        quantity,
      });

      const refreshed = await axios.get(`http://localhost:8080/api/cart/${userId}`);
      return refreshed.data ?? [];
    } catch (error) {
      console.error("Update Cart Error:", error);
      return thunkAPI.rejectWithValue("Failed to update item");
    }
  }
);

// Remove item from cart
export const removeItemFromCart = createAsyncThunk(
  "cart/removeItemFromCart",
  async ({ userId, itemId }, thunkAPI) => {
    try {
      await axios.delete(`http://localhost:8080/api/cart/${userId}/${itemId}`);

      // Refetch updated cart
      
      const refreshed = await axios.get(`http://localhost:8080/api/cart/${userId}`);
      return refreshed.data ?? [];
    } catch (error) {
      console.error("Delete Item Error:", error);
      return thunkAPI.rejectWithValue("Failed to delete item from cart");
    }
  }
);

// ========== CART SLICE ==========

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {
    clearCart: (state) => {
      state.items = [];
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (i) => i.productId._id === action.payload.productId && i.size === action.payload.size
      );
      if (item) item.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (i) => i.productId._id === action.payload.productId && i.size === action.payload.size
      );
      if (item && item.quantity > 1) item.quantity -= 1;
    },
   
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (i) =>
          !(
            i.productId._id === action.payload.productId &&
            i.size === action.payload.size
          )
      );
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(removeItemFromCart.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      });
      
  },        
});

export const {
  clearCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart, 
} = cartSlice.actions;

export default cartSlice.reducer;
