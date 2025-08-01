import express from "express";
import cors from "cors";
import fs from 'fs';
import bcrypt from 'bcryptjs';
import mongoose from "mongoose";
import dotenv from "dotenv";
import Stripe from 'stripe'; // ✅ Stripe import

import connectDB from './config/db.js';
import Product from './models/Product.js';
import User from './models/User.js';
import Cart from './models/Cart.js';
import Wishlist from './models/WishList.js'; 
import Order from './models/Order.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// ✅ Stripe setup
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Connect MongoDB
connectDB();

app.get("/", (req, res) => {
  res.send("hello world");
});


// ==================== PRODUCTS ====================
app.get('/api/products/search', async (req, res) => {
  const query = req.query.q;
  if (!query) {
    return res.status(400).json({ message: 'Search query is required' });
  }
  try {
    const regex = new RegExp(query, 'i');
    const results = await Product.find({
      $or: [
        { name: { $regex: regex } },
        { brand: { $regex: regex } },
        { category: { $regex: regex } }
      ]
    });
    res.json(results);
  } catch (err) {
    console.error('Search Error:', err);
    res.status(500).json({ message: 'Failed to search products' });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

app.get("/api/products/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const product = await Product.findOne({ id });
    if (product) return res.json(product);
    res.status(404).json({ message: "Product not found" });
  } catch (err) {
    res.status(500).json({ message: "Error fetching product" });
  }
});

app.get('/api/products/brand/:brand', async (req, res) => {
  const brand = req.params.brand;
  try {
    const filteredProducts = await Product.find({ brand });
    res.json(filteredProducts);
  } catch (err) {
    res.status(500).json({ message: "Error filtering products" });
  }
});

app.get('/api/products/category/:category', async (req, res) => {
  const { category } = req.params;
  const { brand } = req.query;
  try {
    let query = {
      category: { $regex: new RegExp(category, 'i') }
    };
    if (brand) {
      query.brand = { $regex: new RegExp(brand, 'i') };
    }
    const filteredProducts = await Product.find(query);
    res.json(filteredProducts);
  } catch (err) {
    res.status(500).json({ message: "Error filtering by category/brand" });
  }
});


// ==================== AUTH ====================
app.post('/api/signup', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    if (!username || !email || !password)
      return res.status(400).json({ message: 'All fields are required' });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(409).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({
      message: 'Signup successful',
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during signup' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: 'User not found' });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect)
      return res.status(401).json({ message: 'Invalid password' });

    res.status(200).json({
      message: 'Login successful',
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during login' });
  }
});


// ==================== CART ROUTES ====================
app.get("/api/cart/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate("items.productId");
    res.json(cart ? cart.items : []);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cart" });
  }
});

app.post("/api/cart/:userId", async (req, res) => {
  const { productId, quantity, size } = req.body;
  const { userId } = req.params;
  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId && item.size === size
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.items.push({ productId, quantity, size });
    }

    await cart.save();
    await cart.populate("items.productId");
    res.status(200).json(cart.items);
  } catch (err) {
    res.status(500).json({ message: "Failed to add to cart" });
  }
});

app.delete("/api/cart/:userId/:itemId", async (req, res) => {
  const { userId, itemId } = req.params;
  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(item => item._id.toString() !== itemId);
    await cart.save();
    res.status(200).json(cart.items);
  } catch (err) {
    res.status(500).json({ message: "Failed to remove item from cart" });
  }
});

app.put("/api/cart/:userId/:itemId", async (req, res) => {
  const { userId, itemId } = req.params;
  const { quantity } = req.body;
  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find(i => i._id.toString() === itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.quantity = quantity;
    await cart.save();
    res.status(200).json(cart.items);
  } catch (err) {
    res.status(500).json({ message: "Failed to update quantity" });
  }
});


// ==================== USER PROFILE ====================
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user data' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const { username } = req.body;
    if (!username) return res.status(400).json({ message: 'Username required' });

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { username },
      { new: true }
    ).select('-password');

    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update user' });
  }
});


// ==================== WISHLIST ROUTES ====================
app.get("/api/wishlist/:userId", async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ userId: req.params.userId });
    res.status(200).json(wishlist);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch wishlist" });
  }
});

app.post("/api/wishlist/:userId", async (req, res) => {
  const { product } = req.body;
  try {
    const existing = await Wishlist.findOne({ userId: req.params.userId, "product.id": product.id });
    if (existing) {
      return res.status(409).json({ message: "Item already in wishlist" });
    }

    const newItem = new Wishlist({ userId: req.params.userId, product });
    const saved = await newItem.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Failed to add to wishlist" });
  }
});

app.delete("/api/wishlist/:userId/:itemId", async (req, res) => {
  try {
    await Wishlist.findOneAndDelete({ _id: req.params.itemId, userId: req.params.userId });
    const updatedWishlist = await Wishlist.find({ userId: req.params.userId });
    res.status(200).json(updatedWishlist);
  } catch (err) {
    res.status(500).json({ message: "Failed to remove item from wishlist" });
  }
});


// ==================== USER ORDERS ====================
app.get('/api/orders/user/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).populate("items.productId");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user orders' });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    if (!userId || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Invalid order data" });
    }

    const newOrder = new Order({
      userId,
      items,
      totalAmount,
      createdAt: new Date(),
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error("Error creating order:", err);
    res.status(500).json({ message: "Failed to create order" });
  }
});


// ==================== STRIPE PAYMENT ====================
app.post('/api/payment/create-checkout-session', async (req, res) => {
  const { cartItems } = req.body;

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return res.status(400).json({ message: 'Invalid cart items' });
  }

  try {
    const line_items = cartItems.map((item) => {
      const price = Number(item.price);
      const quantity = Number(item.quantity);

      if (isNaN(price) || isNaN(quantity)) {
        throw new Error(`Invalid price or quantity for item: ${item.name}`);
      }

      return {
        price_data: {
          currency: 'inr',
          product_data: {
            name: item.name,
          },
          unit_amount: Math.round(price * 100),
        },
        quantity: quantity,
      };
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      success_url: 'http://localhost:5173/success',
      cancel_url: 'http://localhost:5173/cancel',
    });

    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error('Stripe error:', err.message);
    res.status(500).json({ message: 'Failed to create Stripe session', error: err.message });
  }
});


// ==================== SERVER ====================
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
