import React from "react";
import { computerData } from "../stores/data/computers";

const Computers = () => {
  const firstFiveImages = computerData.slice(0, 5);

  return (
    <>
      <h2>Computers</h2>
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

export default Computers;
