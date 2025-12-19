import React from "react";
import { menData } from "../stores/data/men";
const firstFiveImages = menData.slice(0, 5);

const Mens = () => {
  return (
    <>
      <h2>Mens Fashon</h2>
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

export default Mens;
