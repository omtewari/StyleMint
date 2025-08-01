
import { useDispatch, useSelector } from 'react-redux';
import { searchProducts } from '../redux/ProductSlice';
import { useLocation, Link } from 'react-router-dom';
import '../styles/searchpage/searchpage.css';

function SearchPage() {
  const query = new URLSearchParams(useLocation().search).get('q');
  const dispatch = useDispatch();
  const { filteredProducts, loading } = useSelector(state => state.products);

  useEffect(() => {
    if (query) {
      dispatch(searchProducts(query));
    }
  }, [query, dispatch]);
  console.log("Filtered Products:", filteredProducts);

  return (
    <div className="search-results">
      <h2>Search Results for "{query}"</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchPage;
