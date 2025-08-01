import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

// Thunk to create a Stripe checkout session
export const createStripeSession = createAsyncThunk(
  'payment/createStripeSession',
  async (cartItems, thunkAPI) => {
   
    const formattedItems = cartItems.map((item) => ({
      name: item.productId.name,
      price: Math.round(Number(item.productId.price)), 
      quantity: Number(item.quantity),
    }));

    console.log('Sending formatted cartItems to backend:', formattedItems);

    try {
      const res = await axios.post('http://localhost:8080/api/payment/create-checkout-session', {
        cartItems: formattedItems,
      });
      return res.data; 
    } catch (error) {
      console.error('Stripe session error:', error);
      return thunkAPI.rejectWithValue('Failed to create Stripe session');
    }
  }
);

// Slice
const paymentSlice = createSlice({
  name: 'payment',
  initialState: {
    loading: false,
    error: null,
    sessionUrl: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createStripeSession.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.sessionUrl = null;
      })
      .addCase(createStripeSession.fulfilled, (state, action) => {
        state.loading = false;
        state.sessionUrl = action.payload.url; // Save Stripe session URL
      })
      .addCase(createStripeSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default paymentSlice.reducer;
