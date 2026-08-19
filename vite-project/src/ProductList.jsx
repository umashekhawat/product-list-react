import React from "react";

function ProductList() {
  const products = [
    { id: 1, name: "Bodycon Dress", price: 2499, category: "Dresses" },
    { id: 2, name: "Classic Handbag", price: 1799, category: "Bags" },
    { id: 3, name: "Stylish Heels", price: 1999, category: "Footwear" },
    { id: 4, name: "Pearl Necklace", price: 999, category: "Jewellery" },
    { id: 5, name: "Silk Scarf", price: 799, category: "Accessories" }
  ];

  return (
    <div className="product-list">
      {products.map((product) => (
        <div className="product-card"
        key={product.id}>
          <h2>{product.name}</h2>
          <span>{product.category}</span>
          <p>Price: ₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;