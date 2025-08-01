import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser, logout } from '../redux/AuthSlice';
import { fetchUserOrders } from '../redux/OrderSlice'; 
import { useNavigate } from 'react-router-dom';
import '../styles/userprofilepage/userprofilepage.css';

function UserProfilePage() {
  const user = useSelector((state) => state.auth.user);
  const { userOrders, loading, error } = useSelector((state) => state.order);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [newUsername, setNewUsername] = useState(user?.username || '');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchUserOrders(user._id)); 
    }
  }, [user, dispatch]);

  const handleUpdateUsername = () => {
    dispatch(updateUser({ userId: user._id, updateFields: { username: newUsername } }));
    setEditing(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="user-profile">
        <h2>Please log in to view your profile</h2>
      </div>
    );
  }

  return (
    <div className="user-profile">
      <h2>User Profile</h2>

      <div className="profile-details">
        <label>Email:</label>
        <p>{user.email}</p>

        <label>Username:</label>
        {editing ? (
          <div className="edit-username">
            <input
              type="text"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
            />
            <button onClick={handleUpdateUsername}>Save</button>
            <button onClick={() => setEditing(false)}>Cancel</button>
          </div>
        ) : (
          <div className="username-display">
            <p>{user.username}</p>
            <button onClick={() => setEditing(true)}>Edit Username</button>
          </div>
        )}
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      <h3>Your Orders</h3>
      {loading ? (
        <p>Loading orders...</p>
      ) : error ? (
        <p>Error fetching orders: {error}</p>
      ) : userOrders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="order-list">
          {userOrders.map((order) => (
            <div key={order._id} className="order-card">
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Total:</strong> ₹{order.total}</p>
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item._id} className="order-item">
                    <img
                      src={item.productId?.image}
                      alt={item.productId?.title}
                    />
                    <p>{item.productId?.title}</p>
                    <p>Price: ₹{item.productId?.price}</p>
                    <p>Qty: {item.quantity}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserProfilePage;
