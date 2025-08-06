import React from 'react';
import "./Homepage.css";

const NewArrivals = () => {
  const products = [
    {
      id: 1,
      name: 'T-shirt with Tape Details',
      image: '/api/placeholder/300/300',
      rating: 4.5,
      reviewCount: 5,
      price: 120,
      originalPrice: null,
      discount: null
    },
    {
      id: 2,
      name: 'Skinny Fit Jeans',
      image: '/api/placeholder/300/300',
      rating: 3.5,
      reviewCount: 5,
      price: 240,
      originalPrice: 260,
      discount: 20
    },
    {
      id: 3,
      name: 'Checkered Shirt',
      image: '/api/placeholder/300/300',
      rating: 4.5,
      reviewCount: 5,
      price: 180,
      originalPrice: null,
      discount: null
    },
    {
      id: 4,
      name: 'Sleeve Striped T-shirt',
      image: '/api/placeholder/300/300',
      rating: 4.5,
      reviewCount: 5,
      price: 130,
      originalPrice: 160,
      discount: 30
    }
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }

    return stars;
  };

  return (
    <section className="new-arrivals">
      <h2 className="section-title">NEW ARRIVALS</h2>
      
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              
              <div className="rating">
                <div className="stars">
                  {renderStars(product.rating)}
                </div>
                <span className="rating-text">{product.rating}/5</span>
              </div>
              
              <div className="pricing">
                <span className="current-price">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="original-price">${product.originalPrice}</span>
                    <span className="discount">-{product.discount}%</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="view-all-btn">View All</button>
    </section>
  );
};

export default NewArrivals;