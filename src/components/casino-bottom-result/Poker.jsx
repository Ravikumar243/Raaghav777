import React from "react";
import "./casino-bottom-result.css";

const label = {
  poker20: ["Winner", "Other"],
  poker: ["Winner", "2 Card", "7 Card"],
};

const Poker = ({ data, gameType }) => {
  if (!data) return null;

  const cards =
    data.card
      ?.split(",")
      .map((c) => c.trim())
      .filter(Boolean) || [];

  const playerA = cards.slice(0, 2);
  const playerB = cards.slice(2, 4);
  const board = cards.slice(4);

  const result =
    data.rdesc
      ?.split("#")
      .map((item) => item.trim()) || [];

  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;



  const winner = String(data.winnat || "")
    .trim()
    .toLowerCase();

  const isPlayerAWinner =
    winner === "player a" ||
    winner === "playera";

  const isPlayerBWinner =
    winner === "player b" ||
    winner === "playerb";


  return (
    <div className="poker-result-container">

      {/* =========================
          PLAYER A
      ========================= */}

      <div
        className={`poker-result-player ${isPlayerAWinner
          ? "poker-result-winner"
          : ""
          }`}
      >


        {isPlayerAWinner && (
          <div className="poker-result-trophy">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/winner.png"
              alt="Winner"
            />
          </div>
        )}

        <div className="poker-result-player-content">

          <h4 className="poker-result-title">
            Player A
          </h4>

          <div className="poker-result-cards">
            {playerA.map((c, i) => (
              <img
                key={i}
                src={getCardImg(c)}
                alt={c}
              />
            ))}
          </div>

        </div>
      </div>

      <div className="poker-player-divider"></div>

      <div
        className={`poker-result-player ${isPlayerBWinner
          ? "poker-result-winner"
          : ""
          }`}
      >

        {/* WINNER ICON */}

        {isPlayerBWinner && (
          <div className="poker-result-trophy">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/winner.png"
              alt="Winner"
            />
          </div>
        )}

        <div className="poker-result-player-content">

          <h4 className="poker-result-title">
            Player B
          </h4>

          <div className="poker-result-cards">
            {playerB.map((c, i) => (
              <img
                key={i}
                src={getCardImg(c)}
                alt={c}
              />
            ))}
          </div>

        </div>
      </div>


      {/* =========================
          BOARD
      ========================= */}

      <div className="poker-result-board">

        <h4 className="poker-result-title">
          Board
        </h4>

        <div className="poker-result-cards">
          {board.map((c, i) => (
            <img
              key={i}
              src={getCardImg(c)}
              alt={c}
            />
          ))}
        </div>

      </div>


      {/* =========================
          WINNER INFO
      ========================= */}

      <div className="poker-result-info">

        {label?.[gameType]?.map(
          (item, index) => (
            <div
              className="poker-result-info-row"
              key={index}
            >
              <span>{item}</span>

              <strong>
                {result?.[index] || "-"}
              </strong>
            </div>
          )
        )}

      </div>

    </div>
  );
};

export default Poker;