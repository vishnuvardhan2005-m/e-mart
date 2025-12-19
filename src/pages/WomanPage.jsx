// src/pages/WomanPage.jsx
import React, { useState } from "react";
import { womanData } from "../stores/data/woman";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const WomanPage = () => {
  const [selectedBrands, setSelectedBrands] = useState([]);

  const brandHandler = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands((prev) => prev.filter((b) => b !== brand));
    } else {
      setSelectedBrands((prev) => [...prev, brand]);
    }
  };

  const filteredProducts =
    selectedBrands.length === 0
      ? womanData
      : womanData.filter((item) => selectedBrands.includes(item.brand));

  return (
    <>
      <Navbar />

      <div className="fullpage">
        {/* Filter Section */}
        <div className="pro-selected">
          {womanData.map((item) => (
            <div className="pro-input" key={item.id ?? item.model}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(item.brand)}
                  onChange={() => brandHandler(item.brand)}
                />
                {item.brand}
              </label>
            </div>
          ))}
        </div>

        {/* Product Section */}
        <div className="PageSection">
          {filteredProducts.length === 0 ? (
            <div className="no-results">No products found.</div>
          ) : (
            filteredProducts.map((item) => (
              <div className="product-card" key={item.id ?? item.model}>
                {/* NOTE: route path below is /womanwear/:id — match this in App.jsx */}
                <Link to={`/womanwear/${item.id}`}>
                  <div className="PageImg">
                    {item.image ? (
                      <img src={item.image} alt={item.model} />
                    ) : (
                      <div
                        style={{ width: 200, height: 200, background: "#eee" }}
                      >
                        No image
                      </div>
                    )}
                  </div>
                </Link>

                <div className="proModel">
                  {item.brand}, {item.model}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default WomanPage;
