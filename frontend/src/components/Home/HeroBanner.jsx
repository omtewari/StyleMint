import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Home/HeroBanner.css';




function HeroBanner({ featured }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % featured.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [featured.length]);

  return (
    <div className="hero-banner">
      {featured.map((product, index) => (
        <Link to={`/product/${product.id}`} key={product.id}>
          <img
            src={product.image}
            alt={product.name}
            className={`banner-image ${index === current ? 'active' : ''}`}
            style={{ display: index === current ? 'block' : 'none' }}
          />
        </Link>
      ))}
    </div>
  );
}

export default HeroBanner;
