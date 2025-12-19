// src/singles/ComputerSingle.jsx
import React from "react";
import { computerData } from "../stores/data/computers.js";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../stores/data/context/CartContext.jsx";

const ComputerSingle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();

  // normalize to string for safe comparison
  const product = computerData.find((item) => String(item.id) === String(id));

  // Debugging helper (uncomment while developing)
  // console.log("route id:", id, "product found:", product);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="ind-section">
          <div style={{ padding: 24 }}>
            <h2>Product not found</h2>
            <p>
              We couldn't find the computer you're looking for. Try going back
              to the list.
            </p>
            <button onClick={() => navigate(-1)}>Go back</button>
          </div>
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
          {/* guard against missing image */}
          {product.image ? (
            <img src={product.image} alt={product.model ?? product.company} />
          ) : (
            <div style={{ width: 420, height: 300, background: "#eee" }}>
              No image
            </div>
          )}
        </div>

        <div className="ind-details space">
          <div className="ind-company">
            <h2>{product.company}</h2>
          </div>

          <div className="ind-model space">
            <h3>{product.model}</h3>
          </div>

          <div className="ind-price space">
            <h2>{product.price}</h2>
          </div>

          <div className="ind-desc space">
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
            }}
          >
            {alreadyInCart ? "Already in cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </>
  );
};

export default ComputerSingle;
