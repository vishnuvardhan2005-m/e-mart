import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../stores/data/context/CartContext.jsx";

const Navbar = () => {
  const { cartItems } = useCart();
  return (
    <>
      <div className="navSection">
        <div className="title">
          <h2>E-Mart</h2>
        </div>
        <div className="search">
          <input type="text" placeholder="search..." />
        </div>
        <div className="user">
          <div className="user-details">SignIN/SignUP</div>
          <Link to="/cart">
            <div className="cart">
              <span>{cartItems.length}</span>
            </div>
          </Link>
        </div>
      </div>
      <div className="subMenu">
        <ul>
          <li>
            <Link to="/mobiles">Mobiles</Link>
          </li>
          <li>
            <Link to="/computers">Computers</Link>
          </li>
          <li>
            <Link to="/watches">Watches</Link>
          </li>
          <li>
            <Link to="/menwear"> menwear</Link>
          </li>
          <li>
            <Link to="/womanwear">womanwear</Link>
          </li>
          <li>
            <Link to="/furniture">furniture</Link>
          </li>
          <li>
            <Link to="/ac">Ac</Link>
          </li>
          <li>
            <Link to="/kitchen">Kitchen</Link>
          </li>
          <li>
            <Link to="/books">books</Link>
          </li>
          <li>
            <Link to="/tv">tv</Link>
          </li>
          <li>
            <Link to="/speaker">speaker</Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
