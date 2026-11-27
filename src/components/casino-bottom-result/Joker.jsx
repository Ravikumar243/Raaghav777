"use client";

import React from "react";
import "./casino-bottom-result.css";
import "./poison.css";

const Joker = ({ data, bets }) => {
  if (!data) return null;

  const selectedJoker = bets?.find(
    (item) => item?.selected?.length > 0
  );

  const cards = data.card?.split(",") || [];

  // ------------------------------------
  // Player Cards
  // ------------------------------------
  const playerACards = [
    cards[0],
    cards[2],
    cards[4],
  ];

  const playerBCards = [
    cards[1],
    cards[3],
    cards[5],
  ];

  // ------------------------------------
  // Base URLs
  // ------------------------------------
  const cardBase = "/v91/static/front/img/cards/";
  const jokerBase = "/v91/static/front/img/joker1/";

  const winnerImage =
    "https://wver.sprintstaticdata.com/v239/static/front/img/winner.png";

  // ------------------------------------
  // Render Card
  // ------------------------------------
  const renderCard = (card, index) => {
    if (!card || card === "1") return null;

    return (
      <img
        key={`${card}-${index}`}
        src={`${cardBase}${card}.jpg`}
        alt={`Card ${card}`}
        className="joker-result-card"
      />
    );
  };


  const renderWinner = () => {
    return (
      <img
        src={winnerImage}
        alt="Winner"
        className="joker-winner-image"
      />
    );
  };

  return (
    <div className="joker-result">

      {/* =================================================
          JOKER
      ================================================= */}
      <div className="joker-result-joker">

        <h4 className="joker-result-joker-title">
          Joker
        </h4>

        <div className="joker-result-joker-card">
          <img
            src={
              selectedJoker?.selected
                ? `${jokerBase}${selectedJoker.selected}.png`
                : `${jokerBase}14.png`
            }
            alt="Joker"
            className="joker-result-joker-image"
          />
        </div>

      </div>


      {/* =================================================
          PLAYERS
      ================================================= */}
      <div className="joker-result-players-row">

        {/* =================================================
            PLAYER A
        ================================================= */}
        <div className="joker-result-player joker-result-player-a">

          <div className="joker-result-player-wrapper">

            {/* Winner LEFT */}
            {/* {data.rdesc === "Player A" && (
              <div className="joker-result-winner">
                {renderWinner()}
              </div>
            )} */}

            {/* Player A content */}
            <div className="joker-result-player-details">

              <h4 className="joker-result-player-title">
                Player A
              </h4>

              <div className="joker-result-player-cards">
                {playerACards.map((card, index) =>
                  renderCard(card, index)
                )}
              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            PLAYER B
        ================================================= */}
        <div className="joker-result-player joker-result-player-b">

          <div className="joker-result-player-wrapper">

            {/* Winner LEFT */}
            {/* {data.rdesc === "Player B" && (
              <div className="joker-result-winner">
                {renderWinner()}
              </div>
            )} */}

            {/* Player B content */}
            <div className="joker-result-player-details">

              <h4 className="joker-result-player-title">
                Player B
              </h4>

              <div className="joker-result-player-cards">
                {playerBCards.map((card, index) =>
                  renderCard(card, index)
                )}
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Joker;