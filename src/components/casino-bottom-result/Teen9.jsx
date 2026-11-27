"use client";

import React from "react";
import "./casino-bottom-result.css";

const Teen9 = ({ data }) => {
  if (!data) return null;

  const { card, winnat, rdesc } = data;

  const cards = card?.split(",") || [];
  const details = rdesc?.split("#") || [];
  const others = details[1] || "";

  const tiger = [cards[0], cards[3], cards[6]];
  const lion = [cards[1], cards[4], cards[7]];
  const dragon = [cards[2], cards[5], cards[8]];

  const players = [
    {
      name: "Tiger",
      cards: tiger,
    },
    {
      name: "Lion",
      cards: lion,
    },
    {
      name: "Dragon",
      cards: dragon,
    },
  ];

  const WINNER_IMAGE =
    "https://cdn.926assets.com/wver/v240/static/front/img/winner.png";

  return (
    <>
      {/* =================================================
          DESKTOP
      ================================================= */}

      <div className="teen9-result-root">

        <div className="teen9-result-players">

          {players.map((player, index) => {

            const isWinner =
              String(winnat || "").toLowerCase() ===
              String(player.name).toLowerCase();

            return (
              <div
                className={`teen9-result-player ${isWinner ? "teen9-result-player-winner" : ""
                  }`}
                key={`${player.name}-${index}`}
              >

                <div className="teen9-result-player-content">

                  {isWinner && (
                    <img
                      src={WINNER_IMAGE}
                      alt="Winner"
                      className="teen9-result-winner-image"
                    />
                  )}

                  <div className="teen9-result-player-info">

                    <div className="teen9-result-title">
                      {player.name}
                    </div>

                    <div className="teen9-result-cards">

                      {player.cards.map((c, i) => (
                        <img
                          key={`${c}-${i}`}
                          className="teen9-result-card"
                          src={`/v91/static/front/img/cards/${c}.jpg`}
                          alt={`Card ${c}`}
                        />
                      ))}

                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

        <div className="teen9-result-desc">

          <div className="teen9-result-desc-row">
            <span>Winner</span>
            <strong>{winnat}</strong>
          </div>

          <div className="teen9-result-desc-row">
            <span>Others</span>
            <strong>{others}</strong>
          </div>

        </div>

      </div>




      <div className="teen9-mobile-result">
        <div className="teen9-mobile-players-area">

          {/* PLAYER COLUMN - keep exactly as before */}
          <div className="teen9-mobile-players">
            {players.map((player, index) => (
              <div
                className="teen9-mobile-player"
                key={`mobile-${player.name}-${index}`}
              >
                <div className="teen9-mobile-player-title">
                  {player.name}
                </div>

                <div className="teen9-mobile-cards">
                  {player.cards.map((c, i) => (
                    <img
                      key={`${c}-${i}`}
                      src={`/v91/static/front/img/cards/${c}.jpg`}
                      alt={`Card ${c}`}
                      className="teen9-mobile-card"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* WINNER ICON - keep on the right side, but position dynamically */}
          {(() => {
            const winnerName = String(winnat || "").toLowerCase();
            let positionClass = "teen9-mobile-winner-lion"; // default

            if (winnerName === "tiger") {
              positionClass = "teen9-mobile-winner-tiger";
            } else if (winnerName === "dragon") {
              positionClass = "teen9-mobile-winner-dragon";
            }

            return (
              <div className={`teen9-mobile-winner ${positionClass}`}>
                <img
                  src={WINNER_IMAGE}
                  alt="Winner"
                  className="teen9-mobile-winner-image"
                />
              </div>
            );
          })()}

        </div>

        {/* RESULT BOX */}
        <div className="teen9-mobile-result-desc">
          <div className="teen9-mobile-desc-row">
            <span>Winner</span>
            <strong>{winnat}</strong>
          </div>

          <div className="teen9-mobile-desc-row">
            <span>Others</span>
            <strong>{others}</strong>
          </div>
        </div>
      </div>
    </>
  );
};

export default Teen9;