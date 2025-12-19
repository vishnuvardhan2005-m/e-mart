import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { tvData } from "../stores/data/tv.js";
import { useCart } from "../stores/data/context/CartContext.jsx";

const TvSingle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();

  // ids in data are strings; normalize comparison
  const product = tvData.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="ind-section" style={{ padding: 24 }}>
          <h2>Product not found</h2>
          <p>We couldn't find the TV you're looking for.</p>
          <button onClick={() => navigate(-1)}>Go back</button>
        </div>
      </>
    );
  }

  const alreadyInCart = cartItems.some(
    (it) => String(it.id) === String(product.id)
  );

  return (
    <>
      <Navbar />
      <div className="ind-section">
        <div className="ind-image">
          {product.image ? (
            <img
              src={`/${product.image}`}
              alt={`${product.brand} ${product.model}`}
            />
          ) : (
            <div style={{ width: 420, height: 300, background: "#eee" }}>
              No image
            </div>
          )}
        </div>

        <div className="ind-details">
          <div className="ind-company">
            <h2>{product.brand}</h2>
          </div>

          <div className="ind-model">
            <h3>{product.model}</h3>
          </div>

          <div className="ind-price">
            <h2>₹{product.price}</h2>
          </div>

          <div className="ind-desc">
            <p>{product.description}</p>
          </div>

          <button
            onClick={() => {
              if (!alreadyInCart) addToCart(product);
            }}
            disabled={alreadyInCart}
            style={{
              opacity: alreadyInCart ? 0.6 : 1,
              cursor: alreadyInCart ? "not-allowed" : "pointer",
              marginTop: 12,
            }}
          >
            {alreadyInCart ? "Already in cart" : "Add to cart"}
          </button>
        </div>
      </div>
    </>
  );
};

export default TvSingle;
