import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  fetchWishlist,
  removeFromWishlist,
} from '../redux/WishListSlice';
import "../styles/wishlist/wishlist.css";

function WishlistPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const wishlist = useSelector((state) => state.wishlist.items);
  const loading = useSelector((state) => state.wishlist.loading);
  const error = useSelector((state) => state.wishlist.error);

  useEffect(() => {
    if (user && user._id) {
      dispatch(fetchWishlist(user._id));
    }
  }, [dispatch, user]);

  const handleRemove = (itemId) => {
    if (user && user._id) {
      dispatch(removeFromWishlist({ userId: user._id, itemId }));
    }
  };

  if (!user) {
    return <p className="empty-wishlist">Please log in to view your wishlist</p>;
  }

  if (loading) return <p>Loading wishlist...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="wishlist-page">
      <h2 className="wishlist-heading">Your Wishlist</h2>
      {wishlist.length === 0 ? (
        <p className="empty-wishlist">Your wishlist is empty</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map(item => (
            <div key={item._id} className="wishlist-card">
              <Link to={`/product/${item.product.id}`}>
                <img src={item.product.image} alt={item.product.name} className="wishlist-image" />
              </Link>
              <h3>{item.product.name}</h3>
              <p>₹{item.product.price}</p>
              <button onClick={() => handleRemove(item._id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WishlistPage;
