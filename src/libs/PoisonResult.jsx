import React from "react";

const PoisonResult = ({ cards = [] }) => {
  const mainCard = cards?.[0]; // ADD = A Diamond

  return (
    <div className="poison-result">

      {/* TITLE */}
      <div className="poison-result-title">
        POISON
      </div>

      {/* MAIN CARD */}
      <div className="poison-result-main-card">
        {mainCard && (
          <img
            src={`/v91/static/front/img/cards/${mainCard}.jpg`}
            alt={`card-${mainCard}`}
          />
        )}
      </div>

      {/* CARD BACKS */}
      <div className="poison-result-cards">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            className="poison-result-small-card"
            key={index}
          >
            <img
              src="/v91/static/front/img/cards/1.jpg"
              alt="card-back"
            />
          </div>
        ))}
      </div>

    </div>
  );
};

export default PoisonResult;