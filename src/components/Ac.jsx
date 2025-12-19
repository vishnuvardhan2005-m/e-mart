import React from "react";
import { acData } from "../stores/data/ac";

const Ac = () => {
  const firstFiveImages = acData.slice(0, 5);
  return (
    <>
      <h2>Acs</h2>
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

export default Ac;
