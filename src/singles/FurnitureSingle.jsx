import React from "react";
import { furnitureData } from "../stores/data/furniture.js";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

import { useCart } from "../stores/data/context/CartContext.jsx";

const FurnitureSingle = () => {
  const { id } = useParams();

  const { addToCart, cartItems } = useCart();

  const product = furnitureData.find((item) => item.id === id);
  return (
    <>
      <Navbar />
      <div className="ind-section">
        <div className="ind-image">
          <img src={product.image} alt={product.model} />
        </div>
        <div className="ind-details">
          <div className="ind-company">
            <h2>{product.company}</h2>
          </div>
          <div className="ind-model">
            <h3>{product.model}</h3>
          </div>
          <div className="ind-price">
            <h2>{product.price}</h2>
          </div>
          <div className="ind-desc">
            <p>{product.description}</p>
          </div>
          <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </>
  );
};

export default FurnitureSingle;
