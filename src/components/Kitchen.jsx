import React from "react";
import { kitchenData } from "../stores/data/kitchen";

const Kitchen = () => {
  const firstFiveImages = kitchenData.slice(0, 5);
  return (
    <>
      <h2>Kitchen</h2>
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

export default Kitchen;
