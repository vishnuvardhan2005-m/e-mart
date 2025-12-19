import React, { useState } from "react";
import { Link } from "react-router-dom";
import { speakerData } from "../stores/data/speaker";
import Navbar from "../components/Navbar";

const SpeakerPage = () => {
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
      ? speakerData
      : speakerData.filter((item) => selectedBrands.includes(item.brand));

  const brands = Array.from(new Set(speakerData.map((p) => p.brand)));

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
          {filteredProducts.map((item, index) => {
            const id = index + 1;
            return (
              <Link key={id} to={`/speaker/${id}`}>
                <div>
                  <div className="PageImg">
                    <img src={`/${item.image}`} alt={item.model} />
                  </div>
                  <div className="proModel">
                    {item.brand}, {item.model}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default SpeakerPage;
