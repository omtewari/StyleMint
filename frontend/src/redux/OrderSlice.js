// redux/orderSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk to place an order
export const placeOrder = createAsyncThunk(
  "order/placeOrder",
  async ({ userId, cartItems, total }, thunkAPI) => {
    try {
      const orderPayload = {
        userId,
        items: cartItems.map((item) => ({
          productId: item.productId._id,
          name: item.productId.name,
          image: item.productId.image,
          quantity: item.quantity,
          size: item.size,
          price: item.productId.price,
        })),
        total,
      };

      const res = await axios.post("http://localhost:8080/api/orders", orderPayload);
      return res.data;
    } catch (error) {
      console.error("Order API Error:", error);
      return thunkAPI.rejectWithValue("Failed to place order.");
    }
  }
);

// Thunk to fetch user orders
export const fetchUserOrders = createAsyncThunk(
  "order/fetchUserOrders",
  async (userId, thunkAPI) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/orders/user/${userId}`);
      return res.data;
    } catch (error) {
      console.error("Fetch Orders Error:", error);
      return thunkAPI.rejectWithValue("Failed to fetch orders.");
    }
  }
);

const OrderSlice = createSlice({
  name: "order",
  initialState: {
    loading: false,
    error: null,
    success: false,
    userOrders: [],
    fetchingOrders: false,
    fetchOrdersError: null,
  },
  reducers: {
    resetOrderState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Place Order
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(placeOrder.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Order failed.";
      })

      // Fetch User Orders
      .addCase(fetchUserOrders.pending, (state) => {
        state.fetchingOrders = true;
        state.fetchOrdersError = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.fetchingOrders = false;
        state.userOrders = action.payload;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.fetchingOrders = false;
        state.fetchOrdersError = action.payload || "Failed to fetch orders.";
      });
  },
});

export const { resetOrderState } = OrderSlice.actions;
export default OrderSlice.reducer;
