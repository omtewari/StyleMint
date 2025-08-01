import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/ProductPage/productpage.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../redux/ProductSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../redux/WishListSlice";
import { addToCart } from "../redux/cartSlice";

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selected: product, loading, error } = useSelector((state) => state.products);
  const wishlist = useSelector((state) => state.wishlist.items);
  const user = useSelector((state) => state.auth.user);

  const [wishlistAdded, setWishlistAdded] = useState(false);
  const [wishlistItemId, setWishlistItemId] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");

  const sizes = ["S", "M", "L", "XL"];

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  useEffect(() => {
    // Check if product is in wishlist
    const match = wishlist.find(
      (item) => item.product.id === parseInt(id) // Ensure `product.id` is compared correctly
    );
    setWishlistAdded(!!match);
    setWishlistItemId(match?._id || null);
  }, [wishlist, id]);

  //  Add to Cart
  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size before adding to cart!");
      return;
    }

    if (!user || !user._id) {
      alert("Please log in to add items to cart");
      return;
    }

    dispatch(
      addToCart({
        userId: user._id,
        productId: product._id,
        quantity: 1,
        size: selectedSize,
      })
    );
  };

  //  Wishlist
  const toggleWishlist = () => {
    if (!user || !user._id) {
      alert("Please log in to manage your wishlist");
      return;
    }

    if (wishlistAdded && wishlistItemId) {
      dispatch(removeFromWishlist({ userId: user._id, itemId: wishlistItemId }));
    } else {
      dispatch(addToWishlist({ userId: user._id, product }));
    }

    setWishlistAdded(!wishlistAdded);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!product) return null;

  return (
    <div className="product-page">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="pproduct-image" />
      </div>

      <div className="product-details">
        <h1 className="product-name">{product.name}</h1>
        <p className="product-price">₹{product.price}</p>

        <div className="size-selection">
          <p>Select Size:</p>
          <div className="size-buttons">
            {sizes.map((size) => (
              <button
                key={size}
                className={`size-button ${selectedSize === size ? "selected" : ""}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <p className="product-description">{product.description}</p>
        <p className="product-category"><strong>Category:</strong> {product.category}</p>
        <p className="product-brand"><strong>Brand:</strong> {product.brand}</p>
        <p className="product-rating"><strong>Rating:</strong> {product.rating}</p>
        <p className="product-stock"><strong>In Stock:</strong> {product.stock}</p>

        <div className="button-group">
          <button className="buy-button" onClick={handleAddToCart}>Add to Bag</button>
          <button
            className={`wishlist-button ${wishlistAdded ? "active" : ""}`}
            onClick={toggleWishlist}
          >
            {wishlistAdded ? "Wishlisted " : "Add to Wishlist ♡"}
          </button>
        </div>

        <a href="/" className="back-button">← Back to Home</a>
      </div>
    </div>
  );
};

export default ProductPage;
