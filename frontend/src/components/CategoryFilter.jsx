import React, { useEffect, useState } from 'react';
import './categoryfilter.css';

function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  return (
    <div className="filter-section">
      <label>
        <input
          type="radio"
          value="all"
          checked={selectedCategory === 'all'}
          onChange={() => setSelectedCategory('all')}
        />
        All
      </label>
      {categories.map((cat, idx) => (
        <label key={idx}>
          <input
            type="radio"
            value={cat}
            checked={selectedCategory === cat}
            onChange={() => setSelectedCategory(cat)}
          />
          {cat}
        </label>
      ))}
    </div>
  );
}

export default CategoryFilter;
