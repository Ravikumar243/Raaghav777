import React from "react";
import "./casino-bottom-result.css";

const label = {
  baccarat: ["Winner", "Winner Pair", "Perfect", "Either", "Big/Small"],
  pbaccarat: ["Winner", "Winner Pair", "Perfect", "Either", "Big/Small"],
  tbaccarat: ["Winner", "Winner Pair", "Perfect", "Either", "Big/Small"],
  baccarat2: ["Winner", "Winner Pair", "Score"],
};

const Baccarat = ({ data, gameType }) => {
  const cards = data?.card?.split(",").map((c) => c.trim()) || [];

  const playerCards = [cards[4], cards[2], cards[0]]
    .filter((card) => card && card !== "1");

  const bankerCards = [cards[1], cards[3], cards[5]]
    .filter((card) => card && card !== "1");

  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  const result = data?.rdesc?.split("#") || [];

  return (
    <div className="casino-result-wrapper">

      <div className="casino-result-player">

        {data?.winnat === "Player" && (
          <img
            src="https://cdn.926assets.com/wver/v240/static/front/img/winner.png"
            alt="Winner"
            className="casino-winner-image"
          />
        )}
        <h4 className="result-title">
          Player
        </h4>

        <div className="casino-result-cards">

          {playerCards.map((c, i) => (
            <img
              key={i}
              src={getCardImg(c)}
              alt={c}
              className={i === 0 ? "l-rotate" : ""}
            />
          ))}



        </div>
      </div>


      {/* =====================================================
          DIVIDER
      ===================================================== */}
      <div className="casino-result-divider"></div>


      {/* =====================================================
          BANKER
      ===================================================== */}
      <div className="casino-result-banker">

        {data?.winnat === "Banker" && (
          <img
            src="https://cdn.926assets.com/wver/v240/static/front/img/winner.png"
            alt="Winner"
            className="casino-winner-image"
          />
        )}

        <h4 className="result-title">
          Banker
        </h4>

        <div className="casino-result-cards">


          {bankerCards.map((c, i) => (
            <img
              key={i}
              src={getCardImg(c)}
              alt={c}
              className={i === 2 ? "r-rotate" : ""}
            />
          ))}



        </div>
      </div>


      {/* =====================================================
          RESULT INFORMATION
      ===================================================== */}
      <div className="casino-result-desc">

        {label?.[gameType]?.map((item, index) => (
          <div
            className="casino-result-desc-item"
            key={index}
          >
            <span className="result-label">
              {item}
            </span>

            <span className="result-value">
              {result?.[index] || "-"}
            </span>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Baccarat;