import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import "../styles/BrandPage/brandpage.css";
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsByBrand } from '../redux/BrandSlice'; 

function BrandPage() {
  const { brand } = useParams();
  const dispatch = useDispatch();

  const { items: products, loading, error } = useSelector((state) => state.brand); 

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    dispatch(fetchProductsByBrand(brand));
  }, [dispatch, brand]);

  useEffect(() => {
    const filtered = selectedCategory === "all"
      ? products
      : products.filter(p => p.category === selectedCategory);

    setFilteredProducts(filtered);
    const uniqueCategories = [...new Set(products.map(p => p.category))];
    setCategories(uniqueCategories);
  }, [products, selectedCategory]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div className="brandd-page">
      <h2 className="brandd-heading">{brand} Products</h2>

      <div className="brand-layout">
        {/* Left Filters */}
        <div className="filter-section">
          <h3>Filter by Category</h3>
          <label>
            <input
              type="radio"
              value="all"
              checked={selectedCategory === "all"}
              onChange={() => setSelectedCategory("all")}
            /> All
          </label>
          {categories.map((cat, idx) => (
            <label key={idx}>
              <input
                type="radio"
                value={cat}
                checked={selectedCategory === cat}
                onChange={() => setSelectedCategory(cat)}
              /> {cat}
            </label>
          ))}
        </div>

        {/* Right Products */}
        <div className="brandproducts-grid">
          {filteredProducts.map(p => (
            <Link to={`/product/${p.id}`} key={p.id}>
              <div className="product-card">
                <img src={p.image} alt={p.name} className="product-image" />
                <div className="brandproduct-info">
                  <h3 className="brandproduct-name">{p.name}</h3>
                  <p className="brandproduct-price">₹{p.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BrandPage;
