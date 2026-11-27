
"use client";

import React from "react";
import "./LottcardLastResults.css";

const LottcardLastResults = ({ results = [] }) => {
  if (!Array.isArray(results) || results.length === 0) {
    return null;
  }

  const getResultValue = (item) => {
    if (typeof item === "string" || typeof item === "number") {
      return item;
    }

    return (
      item?.result ??
      item?.res ??
      item?.card ??
      item?.number ??
      item?.nat ??
      item?.rdesc ??
      "-"
    );
  };

  return (
    <div className="lottcard-last-results d-block d-xl-none">
      <div className="lottcard-last-results-title">
        LAST RESULTS
      </div>

      <div className="lottcard-last-results-grid">
        {results.map((item, index) => (
          <div
            className="lottcard-last-result-item"
            key={item?.mid ?? item?.id ?? index}
          >
            {getResultValue(item)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LottcardLastResults;
