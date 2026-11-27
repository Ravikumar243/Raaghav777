import React from "react";
import "./casino-bottom-result.css";
// import Image from image";
const label = {
  lottcard: ["Result"],
  worli2: ["Pana", "Ocada"],
  worli: ["Pana", "Ocada"],
  "3cardj": ["Result"],
};
const ThreeCards = ({ data, gameType }) => {
  const cards = data.card.split(",").map((c) => c.trim());

  // Result description (already "3  4  6")
  const result = data.rdesc.split("#");

  return (
    <div>
      <div className="row mt-2">
        <div className="col-md-7 text-center">
          <div className="casino-result-cards d-flex justify-content-center gap-1 gap-md-3">
            {cards.map((card, index) => (
              <img
                key={index}
                src={`/v91/static/front/img/cards/${card}.jpg`}
                alt={card}
                width={90}
                height={120}
                className=""
              />
            ))}
          </div>
        </div>
        <div className="col-md-5">
          <div className="casino-result-desc">
            {label &&
              label?.[gameType]?.map((item, index) => {
                return (
                  <div className="casino-result-desc-item" key={index}>
                    <div>{item}</div>
                    <div>{result?.[index]}</div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Result Section */}
      <div className="row mt-2 justify-content-center">

      </div>
    </div>
  );
};

export default ThreeCards;
