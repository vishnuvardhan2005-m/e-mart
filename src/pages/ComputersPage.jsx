import React, { useState } from "react";
import { computerData } from "../stores/data/computers";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function ComputerPage() {
  const [selectedProduct, setSelectedProduct] = useState([]);

  // toggle a company in the selectedProduct array
  const companyHandler = (company) => {
    if (selectedProduct.includes(company)) {
      setSelectedProduct((prev) => prev.filter((c) => c !== company));
    } else {
      setSelectedProduct((prev) => [...prev, company]);
    }
  };

  // build a unique list of companies (so checkboxes don't repeat)
  const companies = Array.from(new Set(computerData.map((p) => p.company)));

  const filteredproduct =
    selectedProduct.length === 0
      ? computerData
      : computerData.filter((item) => selectedProduct.includes(item.company));

  return (
    <>
      <Navbar />

      <div className="fullpage">
        {/* filter column (checkboxes) */}
        <div className="pro-selected">
          {companies.map((company) => (
            <div className="pro-input" key={company}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedProduct.includes(company)}
                  onChange={() => companyHandler(company)}
                />
                {company}
              </label>
            </div>
          ))}
        </div>

        {/* product grid */}
        <div className="PageSection">
          {filteredproduct.length === 0 ? (
            <div className="no-results">No products match your filters.</div>
          ) : (
            filteredproduct.map((item) => (
              <div className="product-card" key={item.id}>
                <Link to={`/computers/${item.id}`}>
                  <div className="PageImg">
                    <img src={item.image} alt={item.model} />
                  </div>
                </Link>

                <div className="proModel">
                  {item.company}, {item.model}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
