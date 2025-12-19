// src/components/Mobiles.jsx
import React from "react";
import { mobileData } from "../stores/data/mobiles";

const Mobiles = () => {
  const firstFiveImages = mobileData.slice(0, 5);
  return (
    <>
      <h2>Mobiles</h2>
      <div className="proSection">
        {firstFiveImages.map((item) => (
          <div className="imgBox">
            <img
              src={item.image}
              className="proImage"
              onError={(e) => {
                e.currentTarget.src = "/assets/placeholder.png";
              }}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Mobiles;
