import { useEffect, useState } from "react";
import "../styles/brandfilter.css"; // make sure path matches your setup

function BrandFilter({ selectedBrand, setSelectedBrand }) {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        const uniqueBrands = [...new Set(data.map(p => p.brand))].sort();
        setBrands(uniqueBrands);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch brands:", err);
        setError("Failed to load brands.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="filter-section">
      <h3 className="filter-title">Filter by Brand</h3>

      {loading && <p>Loading brands...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <>
          <div className="brand-option">
            <input
              type="radio"
              id="all"
              name="brand"
              value=""
              checked={selectedBrand === ""}
              onChange={() => setSelectedBrand("")}
            />
            <label htmlFor="all">All Brands</label>
          </div>

          {brands.map((brand, index) => (
            <div className="brand-option" key={index}>
              <input
                type="radio"
                id={brand}
                name="brand"
                value={brand}
                checked={selectedBrand === brand}
                onChange={() => setSelectedBrand(brand)}
              />
              <label htmlFor={brand}>{brand}</label>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default BrandFilter;
