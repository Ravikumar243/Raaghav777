import React from "react";
import "./casino-bottom-result.css";

const label = {
  dt202: ["Winner", "Pair", "Odd/Even", "Color", "Card"],
  dt6: ["Winner", "Pair", "Odd/Even", "Color", "Suit"],
  pdt6: ["Winner", "Pair", "Odd/Even", "Color", "Suit"],
  tdt6: ["Winner", "Pair", "Odd/Even", "Color", "Suit"],
  dt20: ["Winner", "Pair", "Odd/Even", "Color", "Card"],
  pdt20: ["Winner", "Pair", "Odd/Even", "Color", "Card"],
  tdt20: ["Winner", "Pair", "Odd/Even", "Color", "Card"],
};

const DT20 = ({ data, gameType }) => {
  if (!data) return null;

  // =====================================================
  // CARDS
  // =====================================================

  const cards = data.card?.split(",").map((c) => c.trim()) || [];

  const dragonCard = cards[0];
  const tigerCard = cards[1];

  // =====================================================
  // CARD IMAGE
  // =====================================================

  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  // =====================================================
  // RESULT DESCRIPTION
  // =====================================================

  const result = data.rdesc?.split("#") || [];

  // =====================================================
  // WINNER IMAGE
  // SAME IMAGE AS POISON COMPONENT
  // =====================================================

  const winnerImage =
    "https://wver.sprintstaticdata.com/v239/static/front/img/winner.png";

  const renderWinner = () => {
    return (
      <img
        src={winnerImage}
        alt="Winner"
        className="dt20-result-winner-image"
      />
    );
  };

  // =====================================================
  // RENDER PLAYER
  // =====================================================

  const renderPlayer = (player, card) => {
  const isWinner = data.winnat === player;

  return (
    <div
      className={`dt20-result-player ${
        isWinner ? "dt20-result-player-winner" : ""
      }`}
    >
      <div className="dt20-result-player-content">

        {/* WINNER + PLAYER DETAILS */}
        <div className="dt20-result-player-row">

          {/* WINNER IMAGE */}
          {isWinner && (
            <div className="dt20-result-winner">
              {renderWinner()}
            </div>
          )}

          {/* TITLE + CARD */}
          <div className="dt20-result-player-details">

            <h4 className="dt20-result-title">
              {player}
            </h4>

            <div className="dt20-result-card-wrapper">
              <img
                src={getCardImg(card)}
                alt={`${player} Card`}
                className="dt20-result-card"
              />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

  return (
    <div className="dt20-result">

      {/* =================================================
          MAIN RESULT AREA
      ================================================= */}

      <div className="dt20-result-main">

        {/* =================================================
            DRAGON
        ================================================= */}

        <div className="dt20-result-player-section">
          {renderPlayer("Dragon", dragonCard)}
        </div>


        {/* =================================================
            DIVIDER
        ================================================= */}

        <div className="dt20-result-divider" />


        {/* =================================================
            TIGER
        ================================================= */}

        <div className="dt20-result-player-section">
          {renderPlayer("Tiger", tigerCard)}
        </div>


        {/* =================================================
            RESULT INFORMATION
        ================================================= */}

        <div className="dt20-result-info">

          {label?.[gameType]?.map((item, index) => (
            <div
              className="dt20-result-info-row"
              key={index}
            >
              <div className="dt20-result-info-label">
                {item}
              </div>

              <div className="dt20-result-info-value">
                {result?.[index] || ""}
              </div>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default DT20;