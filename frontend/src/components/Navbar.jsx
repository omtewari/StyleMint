  import React from 'react';
  import '../styles/navbar.css';
  import { Link, useNavigate } from 'react-router-dom';
  import { IoIosSearch } from "react-icons/io";
  import { IoBagHandleOutline } from "react-icons/io5";
  import { CgProfile } from "react-icons/cg";
  import { CiHeart } from "react-icons/ci";
  import { useDispatch, useSelector } from 'react-redux';
  import { logout } from '../redux/AuthSlice';
  import { useState } from 'react';


  function Navbar() {
 
    const navigate = useNavigate();
    const user = useSelector((state) => state.auth.user);
    const cartItems = useSelector((state) => state.cart.items);
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

    const totalQuantity = isLoggedIn && Array.isArray(cartItems)
      ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
      : 0;

    const [query, setQuery] = useState("");

    const handleSearch = (e) => {
      if (e.key === "Enter" && query.trim()) {
        navigate(`/search?q=${encodeURIComponent(query)}`);
      }
    };
    // const handleLogout = () => {
    //   dispatch(logout());
    //   alert("You have been logged out.");
    //   navigate('/login');
    // };

    return (
      <nav className="navbar">
        <div className="logo">
          <Link to="/">StyleMint</Link>
        </div>

        <div className="nav-categories">
          <Link to="/">MEN</Link>
          <Link to="/">WOMEN</Link>
          <Link to="/">KIDS</Link>
          <Link to="/">HOME & LIVING</Link>
          <Link to="/">BEAUTY</Link>
          <Link to="/">STUDIO</Link>
        </div>

        <div className="search-container">
          <IoIosSearch className="search-icon" />
          <input type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearch} placeholder="Search for products, brands and more" />
        </div>

        <div className="nav-icons">
          {user ? (
            <>
              <div className="nav-icon-item">
                <Link className="nav-icon-item" to="/userprofile">
                  <CgProfile />
                  <span>Profile</span>
                </Link>
              </div>

            </>
          ) : (
            <div className="nav-icon-item">
              <Link className="nav-icon-item" to="/login">
                <CgProfile />
                <span>Login</span>
              </Link>
            </div>
          )}

          <div className="nav-icon-item">
            <Link className="nav-icon-item" to="/wishlist">
              <CiHeart />
              <span>Wishlist</span>
            </Link>
          </div>

          <div className="nav-icon-item cart-icon-wrapper">
            <Link className="nav-icon-item" to="/cart">
              <IoBagHandleOutline />
              {isLoggedIn && totalQuantity > 0 && (
                <span className="cart-count-badge">{totalQuantity}</span>
              )}
              <span>Bag</span>
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  export default Navbar;
