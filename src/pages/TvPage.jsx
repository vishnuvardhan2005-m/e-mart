import React, { useState } from "react";
import { Link } from "react-router-dom";
import { tvData } from "../stores/data/tv";
import Navbar from "../components/Navbar";

const TvPage = () => {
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
      ? tvData
      : tvData.filter((item) => selectedBrands.includes(item.brand));

  const brands = Array.from(new Set(tvData.map((p) => p.brand)));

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
          {filteredProducts.map((item) => (
            <Link key={item.id} to={`/tv/${item.id}`}>
              <div>
                <div className="PageImg">
                  <img src={`/${item.image}`} alt={item.model} />
                </div>
                <div className="proModel">
                  {item.brand}, {item.model}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default TvPage;
