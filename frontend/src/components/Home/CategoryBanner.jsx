import React from 'react';
import Slider from 'react-slick';
import '../../styles/Home/categorybanner.css';
import { Link } from 'react-router-dom';

function CategoryBanner({ products = [], loading }) {
  const uniqueCategories = [...new Set(products.map(p => p.category))];
  const categoryImages = uniqueCategories.map(category => {
    const product = products.find(p => p.category === category);
    return { category, image: product?.image };
  });

  const settings = {
    slidesToShow: 5,
    slidesToScroll: 5,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
    pauseOnHover: true
  };

  if (loading || categoryImages.length === 0) return <p>Loading categories...</p>;

  return (
    <div className="category-section">
      <h3 className="category-heading">SHOP BY CATEGORIES</h3>
      <Slider {...settings}>
        {categoryImages.map((cat, index) => (
          <div key={index} className="category-card">
            <Link to={`/category/${encodeURIComponent(cat.category)}`}>
              <img src={cat.image} alt={cat.category} className="category-img" />
            </Link>
            <h3>{cat.category}</h3>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default CategoryBanner;
