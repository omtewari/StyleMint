import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { placeOrder } from '../redux/OrderSlice';
import { clearCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

const SuccessPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const totalPrice = cartItems.reduce((acc, item) => {
    const price = item.productId?.price || 0;
    return acc + price * item.quantity;
  }, 0);

  useEffect(() => {
    if (!user || !user._id) {
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      return;
    }

    // Place order after successful payment
    dispatch(
      placeOrder({
        userId: user._id,
        cartItems,
        total: totalPrice,
      })
    ).then((res) => {
      if (res.type === "order/placeOrder/fulfilled") {
        dispatch(clearCart());
      }
    });
  }, [dispatch, user, cartItems]);

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>✅ Payment Successful!</h2>
      <p>Your order has been placed and will appear in your profile shortly.</p>
    </div>
  );
};

export default SuccessPage;
