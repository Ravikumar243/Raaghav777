import React from "react";
import "./casino-bottom-result.css";

const Poker6 = ({ data }) => {
  if (!data?.card) return null;



  const cards = data.card
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);


  const players = Array.from(
    { length: 6 },
    (_, index) => ({
      id: index + 1,
      cards: [
        cards[index],
        cards[index + 6],
      ],
    })
  );



  const board = cards.slice(12, 17);


  const getCardImg = (card) => {
    if (!card) return "";

    return `/v91/static/front/img/cards/${card}.jpg`;
  };



  const [winnerPlayer, winnerPattern] =
    (data.rdesc || "").split("#");

  const winner =
    data.winnat || winnerPlayer || "";

  /* =========================================================
     PLAYER
     ========================================================= */

  const renderPlayer = (player) => {
    const isWinner =
      winner === `Player ${player.id}`;

    return (
      <div
        key={player.id}
        className={`poker6-result-player ${isWinner
            ? "poker6-result-winner-player"
            : ""
          }`}
      >

        {/* PLAYER NUMBER */}

        <div className="poker6-result-player-number">
          {player.id}
        </div>

        {/* PLAYER CARDS */}

        <div className="poker6-result-player-cards">

          {player.cards.map((card, index) => (
            card ? (
              <img
                key={index}
                src={getCardImg(card)}
                alt={card}
                className="poker6-result-card"
              />
            ) : (
              <div
                key={index}
                className="poker6-result-card-empty"
              />
            )
          ))}

        </div>

        {/* WINNER TROPHY */}

        {isWinner && (
          <div className="poker6-result-trophy">
            <img
              src="https://cdn.926assets.com/wver/v240/static/front/img/winner.png"
              alt="Winner"
              className="poker6-result-winner-image"
            />
          </div>
        )}

      </div>
    );
  };

  return (
    <div className="poker6-result-container">

      {/* =====================================================
          PLAYERS
          ===================================================== */}

      <div className="poker6-result-players-section">

        <div className="poker6-result-players">
          {players.map(renderPlayer)}
        </div>

      </div>


      {/* =====================================================
          BOARD
          ===================================================== */}

      <div className="poker6-result-board-section">

        <div className="poker6-result-board-title">
          Board
        </div>

        <div className="poker6-result-board-cards">

          {board.map((card, index) => (
            card && (
              <img
                key={index}
                src={getCardImg(card)}
                alt={card}
                className="poker6-result-board-card"
              />
            )
          ))}

        </div>

      </div>


      {/* =====================================================
          WINNER / PATTERN
          ===================================================== */}

      <div className="poker6-result-info">

        <div className="poker6-result-info-row">
          <span>Winner</span>
          <strong>{winner}</strong>
        </div>

        <div className="poker6-result-info-row">
          <span>Pattern</span>
          <strong>{winnerPattern}</strong>
        </div>

      </div>

    </div>
  );
};

export default Poker6;