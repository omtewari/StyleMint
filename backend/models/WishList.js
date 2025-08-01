// models/Wishlist.js
import mongoose from 'mongoose';


const wishlistSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  product: { type: Object, required: true }, // or productId if you prefer relational
});

export default mongoose.model('Wishlist', wishlistSchema);
