import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createStripeSession } from "../redux/PaymentSlice"; 
import "../styles/checkoutpage/checkoutpage.css";

const CheckoutPage = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);
  const { loading, error } = useSelector((state) => state.payment); 
  const dispatch = useDispatch()
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((acc, item) => {
    const price = item.productId?.price || 0;
    return acc + price * item.quantity;
  }, 0);

  const handlePayment = async () => {
    if (!user || !user._id) {
      alert("Please login first to proceed with payment.");
      return;
    }

    try {
      const res = await dispatch(createStripeSession(cartItems)).unwrap();
      if (res.url) {
        window.location.href = res.url;
      } else {
        alert("Failed to create Stripe session.");
      }
    } catch (err) {
      alert("Payment failed. Please try again.");
      console.error("Stripe session error:", err);
    }
  };

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      {loading && <p>Redirecting to Stripe...</p>}
      {error && <p className="error-msg">Error: {error}</p>}

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="checkout-items">
            {cartItems.map((item) => (
              <div key={item._id} className="checkout-item">
                <img src={item.productId.image} alt={item.productId.name} />
                <div className="item-details">
                  <h4>{item.productId.name}</h4>
                  <p>Size: {item.size}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Price: ₹{item.productId.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-summary">
            <h3>Total: ₹{totalPrice}</h3>
            <button
              onClick={handlePayment}
              className="pay-now-button"
              disabled={loading}
            >
              {loading ? "Processing..." : "Pay Now"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CheckoutPage;
