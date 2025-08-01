import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCart,
  updateCartItem,
  removeItemFromCart,
} from '../redux/cartSlice';
import { Link } from 'react-router-dom';
import '../styles/cartpage/cartpage.css';

function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchCart(user._id));
    }
  }, [dispatch, user]);

  const handleQuantityChange = (itemId, quantity) => {
    if (quantity < 1 || !user?._id) return;
    dispatch(updateCartItem({ userId: user._id, itemId, quantity }));
  };

  const handleRemove = (itemId) => {
    if (!user?._id) return;
    dispatch(removeItemFromCart({ userId: user._id, itemId }));
  };

  const isCartArray = Array.isArray(cartItems);
  const totalPrice = isCartArray
    ? cartItems.reduce((sum, item) => sum + item.productId.price * item.quantity, 0)
    : 0;

  return (
    <div className="cart-page">
      <h2 className="cart-heading">Your Cart</h2>

      {!isCartArray || cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <img
                src={item.productId.image}
                alt={item.productId.name}
                className="cart-item-image"
              />
              <div className="cart-item-info">
                <Link to={`/product/${item.productId._id}`} className="cart-link">
                  <h3>{item.productId.name}</h3>
                </Link>
                <p>Size: {item.size}</p>
                <p>Price: ₹{item.productId.price}</p>
                <div className="quantity-controls">
                  <button onClick={() => handleQuantityChange(item._id, item.quantity + 1)}>+</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item._id, item.quantity - 1)}>-</button>
                </div>
                <button className="remove-button" onClick={() => handleRemove(item._id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isCartArray && cartItems.length > 0 && (
        <div className="cart-summary">
          <h3>Total: ₹{totalPrice}</h3>
          <Link to="/checkout" className="checkout-link">
          <button className="checkout-button">Proceed to Checkout</button>
          </Link>
        </div>
      )}
    </div>
  );
}

export default CartPage;
