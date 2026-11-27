import React from "react";
import "./casino-bottom-result.css";

const label = {
  card32eu: ["Winner", "Odd/Even", "Black/Red", "Total", "Single"],
  card32: ["Winner"],
  pcard32: ["Winner"],
  tcard32: ["Winner"],
};

const faceCardMap = {
  A: 1,
  J: 11,
  Q: 12,
  K: 13,
};

const Card32 = ({ data, gameType }) => {
  const rawCards = data.card.split(",").map((c) => c.trim());

  const getCardValue = (card) => {
    if (card == 1) return 0;

    const value = card.slice(0, card.length - 2);
    const rank = value.toUpperCase();

    const num = isNaN(rank)
      ? faceCardMap[rank] || 0
      : parseInt(rank, 10);

    return num;
  };

  const players = [8, 9, 10, 11].map((id, idx) => {
    const cards = [];

    if (rawCards[idx] && rawCards[idx] !== "1") {
      cards.push(rawCards[idx]);
    }

    if (rawCards[idx + 4] && rawCards[idx + 4] !== "1") {
      cards.push(rawCards[idx + 4]);
    }

    const sumOfCardValues = cards
      .filter((c) => c != 1)
      .reduce((acc, c) => acc + getCardValue(c), 0);

    return {
      id,
      name: `Player ${id}`,
      cards,
      score: id + sumOfCardValues,
      winner: data.winnat === `Player ${id}`,
    };
  });

  const result = data.rdesc.split("#");

  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  return (
    <div className="card32-result">

      {/* =====================================================
          PLAYERS + WINNER INFO
      ===================================================== */}
      <div className="card32-result-layout">

        {/* PLAYERS */}
        <div className="card32-result-players">

          {players.map((player) => (
            <div
              className={`card32-result-player ${
                player.winner ? "card32-result-winner" : ""
              }`}
              key={player.id}
            >

              {/* PLAYER TITLE */}
              <div className="card32-result-title">
                {player.name}

                {player.score && (
                  <>
                    {" - "}
                    <span>{player.score}</span>
                  </>
                )}
              </div>

              {/* CARDS */}
              <div className="card32-result-cards">

                {player.cards.map((card, idx) => (
                  <img
                    key={idx}
                    src={getCardImg(card)}
                    alt={card}
                    className="card32-result-card"
                  />
                ))}

                {/* WINNER TROPHY */}
                {player.winner && (
                  <div className="card32-result-trophy">
                    <img src="https://wver.sprintstaticdata.com/v238/static/front/img/winner.png" alt="" />
                  </div>
                )}

              </div>
            </div>
          ))}

        </div>

        {/* =====================================================
            WINNER INFORMATION
        ===================================================== */}
        <div className="card32-result-info">

          {label?.[gameType]?.map((item, index) => (
            <div
              className="card32-result-info-row"
              key={index}
            >
              <div className="card32-result-info-label">
                {item}
              </div>

              <div className="card32-result-info-value">
                {result?.[index]}
              </div>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Card32;