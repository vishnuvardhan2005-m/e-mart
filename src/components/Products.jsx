// src/components/Products.jsx
import React from "react";
import Mobiles from "./Mobiles";
import Computers from "./Computers";
import Watches from "./Watches";
import Mens from "./Mens";
import Women from "./Women";
import Furniture from "./Furniture";
import Ac from "./Ac";
import Kitchen from "./Kitchen";

const Products = () => {
  return (
    <div className="products-page">
      <Mobiles />
      <Computers />
      <Watches />
      <Mens />
      <Women />
      <Furniture />
      <Ac />
      <Kitchen />
    </div>
  );
};

export default Products;
