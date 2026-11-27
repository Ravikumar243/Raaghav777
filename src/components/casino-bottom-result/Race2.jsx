
"use client";

import React from "react";
import "./casino-bottom-result.css";

const Race2 = ({ data }) => {
  if (!data) return null;

  const {
    card = "",
    rdesc = "",
    winnat = "",
  } = data;

  // Cards
  const cards = String(card)
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1");

  // Players A-D
  const players = [
    "Player A",
    "Player B",
    "Player C",
    "Player D",
  ].map((name, idx) => ({
    name,
    img: cards[idx] || null,
    winner: String(winnat)
      .toLowerCase()
      .includes(name.toLowerCase()),
  }));

  // Card image
  const getCardImage = (code) =>
    `/v91/static/front/img/cards/${code}.jpg`;

  const handleImgError = (e) => {
    e.currentTarget.style.visibility = "hidden";
  };

  // Winner image
  const winnerImage =
    "https://wver.sprintstaticdata.com/v239/static/front/img/winner.png";

  const renderWinner = () => (
    <img
      src={winnerImage}
      alt="Winner"
      className="race2v2-winner-image"
    />
  );

  return (
    <div className="race2v2-result">

      {/* MAIN LAYOUT */}
      <div className="race2v2-main-row">

        {/* FOUR PLAYERS */}
        <div className="race2v2-players">

          {players.map((player, index) => (
            <div
              key={index}
              className={`race2v2-player ${
                player.winner
                  ? "race2v2-winning-player"
                  : ""
              }`}
            >

              {/* WINNER TROPHY */}
              {player.winner && (
                <div className="race2v2-winner">
                  {renderWinner()}
                </div>
              )}

              {/* PLAYER NAME + CARD */}
              <div className="race2v2-player-details">

                <h4 className="race2v2-player-title">
                  {player.name}
                </h4>

                <div className="race2v2-card-row">
                  {player.img && (
                    <img
                      src={getCardImage(player.img)}
                      alt={player.name}
                      className="race2v2-card"
                      onError={handleImgError}
                    />
                  )}
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* WINNER INFORMATION */}
        <div className="race2v2-info">

          <div className="race2v2-info-box">

            <div className="race2v2-info-item">

              <div className="race2v2-info-label">
                Winner
              </div>

              <div className="race2v2-info-value">
                {rdesc}
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Race2;