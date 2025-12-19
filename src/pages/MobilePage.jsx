import React from "react";
import { mobileData } from "../stores/data/mobiles";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { useState } from "react";

const MobilePage = () => {
  const [selectedProduct, setSelectedProduct] = useState([]);

  const companyHandler = (mango) => {
    if (selectedProduct.includes(mango)) {
      setSelectedProduct(selectedProduct.filter((item) => item !== mango));
    } else {
      setSelectedProduct([...selectedProduct, mango]);
    }
  };

  const filteredproduct =
    selectedProduct.length === 0
      ? mobileData
      : mobileData.filter((item) => selectedProduct.includes(item.company));

  return (
    <>
      <Navbar />

      <div className="fullpage">
        <div className="pro-selected">
          {mobileData.map((phone) => {
            return (
              <div className="pro-input">
                <label>
                  <input
                    type="checkbox"
                    checked={selectedProduct.includes(phone.company)}
                    onChange={() => companyHandler(phone.company)}
                  />
                  {phone.company}
                </label>
              </div>
            );
          })}
        </div>
        <div className="PageSection">
          {filteredproduct.map((item) => {
            return (
              <div>
                <Link to={`/mobiles/${item.id}`}>
                  <div className="PageImg">
                    <img src={item.image} alt={mobileData.model} />
                  </div>
                </Link>
                <div className="proModel">
                  {item.company}, {item.model}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default MobilePage;
