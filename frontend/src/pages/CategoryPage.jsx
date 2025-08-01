import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryProducts } from '../redux/CategorySlice';
import BrandFilter from '../components/BrandFilter';
import "../styles/CategoryPage/categorypage.css";

function CategoryPage() {
  const { category } = useParams();
  const dispatch = useDispatch();
  const [selectedBrand, setSelectedBrand] = useState('');

  const { items: products, loading, error } = useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchCategoryProducts({ category, brand: selectedBrand }));
  }, [category, selectedBrand, dispatch]);

  return (
    <div className="category-page">
      <h2 className="categoryy-heading">{category} Products</h2>

      <div className="category-content">
        <div className="filter-sidebar">
          <BrandFilter 
            selectedBrand={selectedBrand} 
            setSelectedBrand={setSelectedBrand} 
          />
        </div>

        <div className="products-grid">
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p style={{ color: "red" }}>Error: {error}</p>
          ) : products.length > 0 ? (
            products.map(p => (
              <Link to={`/product/${p.id}`} key={p.id}>
                <div className="product-card">
                  <img src={p.image} alt={p.name} className="product-image" />
                  <div className="product-info">
                    <h3 className="product-name">{p.name}</h3>
                    <p className="product-price">₹{p.price}</p>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p style={{ marginTop: "2rem", color: "grey" }}>No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CategoryPage;
