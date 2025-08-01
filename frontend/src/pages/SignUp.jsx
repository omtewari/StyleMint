import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetSignupSuccess, signupUser } from '../redux/AuthSlice';
import { useNavigate } from 'react-router-dom';
import "../styles/Auth/auth.css";

function SignUp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({ username: '', email: '', password: '' });

  const { loading, error,signupSuccess} = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(signupUser(form));
  };

 useEffect(() => {
  if (signupSuccess) {
    alert("Signup successful! Please login.");
    navigate('/login');
    dispatch(resetSignupSuccess()); 
  }
}, [signupSuccess, navigate, dispatch]);

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button type="submit" disabled={loading}>{loading ? "Signing up..." : "Create Account"}</button>
        {error && <p className="error-msg">{error}</p>}
      </form>
      <p>Already have an account? <a href="/login">Login here</a></p>
    </div>
  );
}

export default SignUp;
