import React from "react";
import { womanData } from "../stores/data/woman";

const Women = () => {
  const firstFiveImages = womanData.slice(0, 5);
  return (
    <>
      <h2>Womens Fashon</h2>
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

export default Women;
