import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "../../styles/Home/offerbanner.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function OfferBanner({ products=[] }) {
  const under1500 = products.filter(p => p.price <= 1500);

  const settings = {
    infinite: true,
    speed: 1000,
    slidesToShow: 5,
    slidesToScroll: 5,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    arrows: true,
  };

  return (
    <div className="under1500-section">
      <h2 className="under1500-title">BEST PICKS UNDER ₹1500</h2> 
      <Slider {...settings}>
        {under1500.map(product => (
          <Link 
            to={`/product/${product.id}`} 
            key={product.id} 
            className="product-slide"
          >
            <img src={product.image} alt={product.name} />
            <p>{product.name}</p>
            <p>₹{product.price}</p>
          </Link>
        ))}
      </Slider>
    </div>
  );
}




export default OfferBanner;
