"use client";

import React from "react";
import "./casino-bottom-result.css";
import "./poison.css"

const Poison = ({ data, title }) => {
  if (!data) return null;

  // ------------------------------------
  // Cards
  // ------------------------------------
  const cards = data.card?.split(",") || [];

  const poisonCard = cards[0];

  const playerACards = [
    cards[1],
    cards[3],
    cards[5],
  ];

  const playerBCards = [
    cards[2],
    cards[4],
    cards[6],
  ];

  // ------------------------------------
  // Result description
  // ------------------------------------
  const [winner, oddEven, color, suit] =
    data.rdesc?.split("#") || [];


  const imgBase =
    "/v91/static/front/img/cards/";

  const winnerImage =
    "https://wver.sprintstaticdata.com/v239/static/front/img/winner.png";

  const renderCard = (card, index) => {
    if (!card) return null;

    const cardSrc =
      card === "1"
        ? "https://wver.sprintstaticdata.com/v239/static/front/img/cards/1.png"
        : `${imgBase}${card}.jpg`;

    return (
      <img
        key={`${card}-${index}`}
        src={cardSrc}
        alt={`Card ${card}`}
        className="poison-result-card"
      />
    );
  };

  // ------------------------------------
  // Winner image
  // ------------------------------------
  const renderWinner = () => {
    return (
      <img
        src={winnerImage}
        alt="Winner"
        className="poison-winner-image"
      />
    );
  };

  return (
    <div className="poison-result-container">
      <div className="row g-0 poison-main">
        <div className="col-12 col-md-8 poison-players-section">

          {/* Joker */}
          <div className="text-center poison-joker-section">

            <h4 className="poison-joker-title">
              {title}
            </h4>

            <div className="poison-joker-card">
              {renderCard(poisonCard, 0)}
            </div>

          </div>


          <div className="row g-0 poison-players-row">


            <div className="col-6 poison-player poison-player-a">
              <div className="poison-player-b-wrapper">
                {/* Winner on LEFT */}
                {data.winnat === "Player A" && (
                  <div className="poison-winner">
                    {renderWinner()}
                  </div>
                )}
                <div className="poison-player-b-details">
                  <h4 className="poison-player-title">
                    Player A
                  </h4>

                  {/* Cards directly below Player A */}
                  <div className="poison-player-cards">
                    {playerACards.map((card, index) =>
                      renderCard(card, index)
                    )}
                  </div>
                </div>
              </div>

            </div>


            <div className="col-6 poison-player poison-player-b">

              <div className="poison-player-b-wrapper">

                {/* Winner on LEFT */}
                {data.winnat === "Player B" && (
                  <div className="poison-winner">
                    {renderWinner()}
                  </div>
                )}

                {/* Player B title + cards on RIGHT */}
                <div className="poison-player-b-details">

                  <h4 className="poison-player-title">
                    Player B
                  </h4>

                  <div className="poison-player-cards">
                    {playerBCards.map((card, index) =>
                      renderCard(card, index)
                    )}
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            RESULT INFORMATION
        ================================================= */}
        <div className="col-12 col-md-4 poison-info-column">

          <div className="poison-result-desc">

            {winner && (
              <div className="poison-result-row">
                <div className="poison-result-label">
                  Winner
                </div>

                <div className="poison-result-value">
                  {winner}
                </div>
              </div>
            )}

            {oddEven && (
              <div className="poison-result-row">
                <div className="poison-result-label">
                  Odd/Even
                </div>

                <div className="poison-result-value">
                  {oddEven}
                </div>
              </div>
            )}

            {color && (
              <div className="poison-result-row">
                <div className="poison-result-label">
                  Color
                </div>

                <div className="poison-result-value">
                  {color}
                </div>
              </div>
            )}

            {suit && (
              <div className="poison-result-row">
                <div className="poison-result-label">
                  Suit
                </div>

                <div className="poison-result-value">
                  {suit}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Poison;