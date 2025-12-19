import React from "react";
import { furnitureData } from "../stores/data/furniture";

const Furniture = () => {
  const firstFiveImages = furnitureData.slice(0, 5);
  return (
    <>
      <h2>Furniture</h2>
      <div className="proSection">
        {firstFiveImages.map((item) => (
          <div className="imgBox">
            <img
              src={item.image}
              className="proImage"
              onError={(e) => {
                e.currentTarget.src = "/assets/placeholder.png"; //
              }}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Furniture;
