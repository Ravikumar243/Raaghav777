"use client";

import React from "react";
import "./casino-bottom-result.css";

const WINNER_IMAGE =
  "https://cdn.926assets.com/wver/v240/static/front/img/winner.png";

const Teen41 = ({ data }) => {
  if (!data) return null;

  const { card, winnat, rdesc } = data;

  const parts = (rdesc || "").split("#");
  const under = parts[1] || "";

  const cards = (card || "").split(",");

  // Card mapping
  const playerA = [cards[0], cards[2], cards[4]];
  const playerB = [cards[1], cards[3], cards[5]];

  return (
    <div className="teen41-result">

      {/* ================================
          PLAYERS
      ================================= */}
      <div className="teen41-players">

        {/* PLAYER A */}
        {/* PLAYER A */}
        <div className="teen41-player teen41-player-a">
          <div className="teen41-player-content">

            <div className="teen41-player-a-wrapper">

              {/* Winner image */}
              {winnat === "Player A" && (
                <div className="teen41-winner">
                  <img
                    src={WINNER_IMAGE}
                    alt="Winner"
                    className="teen41-winner-image"
                  />
                </div>
              )}

              <div className="teen41-player-details">
                <h4 className="teen41-player-title">
                  Player A
                </h4>

                <div className="teen41-cards">
                  {playerA.map((c, idx) => (
                    <img
                      key={idx}
                      className="teen41-card"
                      src={`/v91/static/front/img/cards/${c}.jpg`}
                      alt={`Card ${c}`}
                    />
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* PLAYER B */}
        <div className="teen41-player teen41-player-b">
          <div className="teen41-player-content">

            <div className="teen41-player-b-wrapper">

              {/* Winner image */}
              {winnat === "Player B" && (
                <div className="teen41-winner">
                  <img
                    src={WINNER_IMAGE}
                    alt="Winner"
                    className="teen41-winner-image"
                  />
                </div>
              )}

              <div className="teen41-player-details">
                <h4 className="teen41-player-title">
                  Player B
                </h4>

                <div className="teen41-cards">
                  {playerB.map((c, idx) => (
                    <img
                      key={idx}
                      className="teen41-card"
                      src={`/v91/static/front/img/cards/${c}.jpg`}
                      alt={`Card ${c}`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ================================
          WINNER INFORMATION
      ================================= */}
      <div className="teen41-info">

        {winnat && (
          <div className="teen41-info-row">
            <span>Winner</span>
            <strong>{winnat}</strong>
          </div>
        )}

        {under && (
          <div className="teen41-info-row">
            <span>Consecutive</span>
            <strong></strong>
          </div>
        )}
        {under && (
          <div className="teen41-info-row">
            <span>Under/Over</span>
            <strong>{under}</strong>
          </div>
        )}
      </div>

    </div>
  );
};

export default Teen41;