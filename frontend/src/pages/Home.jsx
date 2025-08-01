import React, { useEffect } from 'react';
import '../styles/home.css';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/Home/HeroBanner';
import OfferBanner from '../components/Home/OfferBanner.jsx';
import CategoryBanner from '../components/Home/CategoryBanner.jsx';
import BrandBanner from '../components/Home/BrandBanner.jsx';
import { fetchProducts } from '../redux/ProductSlice';

function Home() {
  const dispatch = useDispatch();
  const { data: products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const featuredProducts = products.slice(0, 5);

  return (
    <div className="home-container">
      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && (
        <>
          <HeroBanner featured={featuredProducts} />
          <OfferBanner products={products} />
          <CategoryBanner products={products} loading={loading} />
          <BrandBanner products={products} loading={loading} />

          {/* Product Grid Section */}
          <div className="product-grid">
            {products.map((product) => (
              <Link
                to={`/product/${product.id}`}
                key={product.id}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="product-card">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <h3>{product.name}</h3>
                  <p>₹{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
