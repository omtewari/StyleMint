import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  tags: { type: [String], default: [] },
  rating: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  image: { type: String }
});

export default mongoose.model("Product", productSchema);
