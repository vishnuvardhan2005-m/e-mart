import { useState } from "react";
import { menData } from "../stores/data/men";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const MenWearPage = () => {
  const [selectedBrands, setSelectedBrands] = useState([]);

  const brandHandler = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands((prev) => prev.filter((b) => b !== brand));
    } else {
      setSelectedBrands((prev) => [...prev, brand]);
    }
  };

  const filteredProduct =
    selectedBrands.length === 0
      ? menData
      : menData.filter((item) => selectedBrands.includes(item.brand));

  return (
    <>
      <Navbar />

      <div className="fullpage">
        {/* ---- Filter Section ---- */}
        <div className="pro-selected">
          {menData.map((item) => (
            <div className="pro-input" key={item.id}>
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

        {/* ---- Product Section ---- */}
        <div className="PageSection">
          {filteredProduct.map((item) => (
            <div key={item.id}>
              <Link to={`/menwear/${item.id}`}>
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

export default MenWearPage;
