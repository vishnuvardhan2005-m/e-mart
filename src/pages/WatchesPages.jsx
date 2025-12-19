import React, { useState } from "react";
import { watchData } from "../stores/data/watch";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const WatchesPages = () => {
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
      ? watchData
      : watchData.filter((item) => selectedBrands.includes(item.brand));

  const brands = Array.from(new Set(watchData.map((p) => p.brand)));

  return (
    <>
      <Navbar />
      <div className="fullpage">
        {/* Filter Section */}
        <div className="pro-selected">
          {brands.map((brand) => (
            <div className="pro-input" key={brand}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => brandHandler(brand)}
                />
                {brand}
              </label>
            </div>
          ))}
        </div>

        {/* Product Section */}
        <div className="PageSection">
          {filteredProducts.length === 0 ? (
            <div className="no-results">No watches found.</div>
          ) : (
            filteredProducts.map((item) => (
              <div className="product-card" key={item.id ?? item.model}>
                <Link to={`/watches/${item.id}`}>
                  <div className="PageImg">
                    {item.image ? (
                      <img src={item.image} alt={item.model} />
                    ) : (
                      <div
                        style={{ width: 200, height: 140, background: "#eee" }}
                      >
                        No image
                      </div>
                    )}
                  </div>
                </Link>

                <div className="proModel">
                  {item.company}, {item.model}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default WatchesPages;
