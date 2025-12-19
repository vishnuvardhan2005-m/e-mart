import React from "react";
import { watchData } from "../stores/data/watch";

const Watches = () => {
  const firstFiveImages = watchData.slice(0, 5);
  return (
    <>
      <h2>Watches</h2>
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

export default Watches;
