import React from "react";
import { useCart } from "./context/CartContext.jsx"; // path looks correct

const UserCart = () => {
  const { cartItems = [], addToCart, removeFromCart } = useCart();

  if (!cartItems || cartItems.length === 0) {
    return <div className="cart-empty">Your cart is empty</div>;
  }

  return (
    <div>
      {cartItems.map((item, idx) => {
        const key = item.id ?? idx; // prefer unique id, fallback to index
        return (
          <div className="cart-section" key={key}>
            <div className="cart-img">
              <img src={item.image} alt={item.model ?? item.product} />
            </div>
            <div className="cart-details">
              <h3>{item.product}</h3>
              <h2>{item.price}</h2>
              <h3>{item.model}</h3>

              {/* optional remove button */}
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UserCart;
