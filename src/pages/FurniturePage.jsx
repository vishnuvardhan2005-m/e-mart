import React, { useState } from "react";
import { furnitureData } from "../stores/data/furniture";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const FurniturePage = () => {
  const [selectedBrands, setSelectedBrands] = useState([]);

  const brandHandler = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands((prev) => prev.filter((b) => b !== brand));
    } else {
      setSelectedBrands((prev) => [...prev, brand]);
    }
  };

  const filteredproduct =
    selectedBrands.length === 0
      ? furnitureData
      : furnitureData.filter((item) => selectedBrands.includes(item.brand));

  return (
    <>
      <Navbar />

      <div className="fullpage">
        {/* Filter Section */}
        <div className="pro-selected">
          {furnitureData.map((prod) => (
            <div className="pro-input" key={prod.id ?? prod.model}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(prod.brand)}
                  onChange={() => brandHandler(prod.brand)}
                />
                {prod.brand}
              </label>
            </div>
          ))}
        </div>

        {/* Product Section */}
        <div className="PageSection">
          {filteredproduct.map((item) => (
            <div key={item.id ?? item.model}>
              <Link to={`/furniture/${item.id}`}>
                <div className="PageImg">
                  <img src={item.image} alt={item.model} />
                </div>
              </Link>
              <div className="proModel">
                {item.brand}, {item.model}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FurniturePage;
