import React from 'react';
import Slider from 'react-slick';
import '../../styles/Home/brandbanner.css';
import { Link } from 'react-router-dom';

function BrandBanner({ products = [], loading }) {
  const uniqueBrands = [...new Set(products.map(p => p.brand))];
  const brandImages = uniqueBrands.map(brand => {
    const product = products.find(p => p.brand === brand);
    return { brand, image: product?.image };
  });

  const settings = {
    slidesToShow: 5,
    slidesToScroll: 5,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
    pauseOnHover: true,
  };

  if (loading || brandImages.length === 0) return <p>Loading brands...</p>;

  return (
    <div className="brand-section">
      <h3 className="brand-heading">SHOP BY BRANDS</h3>
      <Slider {...settings}>
        {brandImages.map((b, index) => (
          <div key={index} className="brand-card">
            <Link to={`/brand/${encodeURIComponent(b.brand)}`}>
              <img src={b.image} alt={b.brand} className="brand-img" />
            </Link>
            <h3>{b.brand}</h3>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default BrandBanner;
