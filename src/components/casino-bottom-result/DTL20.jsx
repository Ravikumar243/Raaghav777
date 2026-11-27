import React from "react";
import "./casino-bottom-result.css";

const DTL20 = ({ data }) => {
  // Split card string
  const cards = data.card.split(",").map((c) => c.trim());

  // Assign cards
  const dragonCard = cards[0];
  const tigerCard = cards[1];
  const lionCard = cards[2];

  // Card image
  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  // Winner | Red/Black | Odd/Even | Card
  const [winner, color, oddEven, cardValues] =
    data.rdesc.split("#");

  // Winner image
  const WINNER_ICON =
    "https://cdn.926assets.com/wver/v240/static/front/img/winner.png";

  const renderPlayer = (title, card, isWinner) => {
    return (
      <div className="dtl20-player">
        {/* FIRST DIV - WINNER */}
        <div className="dtl20-winner">
          {isWinner && (
            <img
              src={WINNER_ICON}
              alt="Winner"
              className="dtl20-winner-img"
            />
          )}
        </div>

        {/* SECOND DIV - TITLE + CARD */}
        <div className="dtl20-player-content">
          <h4 className="result-title">{title}</h4>

          <div className="casino-result-cards">
            <img
              src={getCardImg(card)}
              alt={`${title} Card`}
              className="img-fluid"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dtl20-result">

      {/* LEFT SIDE - PLAYERS */}
      <div className="dtl20-players">

        {renderPlayer(
          "Dragon",
          dragonCard,
          data.winnat === "Dragon"
        )}

        {renderPlayer(
          "Tiger",
          tigerCard,
          data.winnat === "Tiger"
        )}

        {renderPlayer(
          "Lion",
          lionCard,
          data.winnat === "Lion"
        )}

      </div>

      {/* RIGHT SIDE - INFORMATION BOX */}
      <div className="dtl20-result-info">

        <div className="dtl20-info-row">
          <div className="dtl20-info-label">
            Winner
          </div>
          <div className="dtl20-info-value">
            {winner}
          </div>
        </div>

        <div className="dtl20-info-row">
          <div className="dtl20-info-label">
            Red/Black
          </div>
          <div className="dtl20-info-value">
            {color}
          </div>
        </div>

        <div className="dtl20-info-row">
          <div className="dtl20-info-label">
            Odd/Even
          </div>
          <div className="dtl20-info-value">
            {oddEven}
          </div>
        </div>

        <div className="dtl20-info-row">
          <div className="dtl20-info-label">
            Card
          </div>
          <div className="dtl20-info-value">
            {cardValues}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DTL20;