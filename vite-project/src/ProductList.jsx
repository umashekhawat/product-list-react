import React from 'react';

// Child Component
const ProductCard = ({ name, price, category }) => {
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p className="product-price">₹{price}</p>
      <span className="product-category">{category}</span>
    </div>
  );
};

const ProductList = () => {
  const products = [
    { id: 101, name: 'Silk Hair Bows', price: 2999, category: 'Accessories' },
    { id: 102, name: 'Silk Scrunchies', price: 4999, category: 'Hair Accessories' },
    { id: 103, name: 'Tote Bag', price: 1999, category: 'Bags' },
    { id: 104, name: 'Mini Pouch', price: 1299, category: 'HandBag' },
    { id: 105, name: 'Facial Roller', price: 3499, category: 'Self Care' }
  ];

  return (
    <div className="product-list-container">
      <h2>Featured Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id} y
            name={product.name}
            price={product.price}
            category={product.category}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;