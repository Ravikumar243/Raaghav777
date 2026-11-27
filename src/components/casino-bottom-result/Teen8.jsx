"use client";

import React from "react";
import "./casino-bottom-result.css";

const Teen8 = ({ data }) => {
  if (!data) return null;

  const { card, winnat, rdesc } = data;

  const cards = (card || "")
    .split(",")
    .map((s) => s.trim());

  /* =====================================================
     CARD MAPPING
     27 CARDS

     Player 1-8 = 0-7
     Dealer      = 8

     Player 1-8 = 9-16
     Dealer      = 17

     Player 1-8 = 18-25
     Dealer      = 26
  ===================================================== */

  const getHand = (n) => {
    const idx = Number(n) - 1;

    return [
      cards[idx],
      cards[9 + idx],
      cards[18 + idx],
    ].filter(Boolean);
  };

  const getDealer = () => {
    return [
      cards[8],
      cards[17],
      cards[26],
    ].filter(Boolean);
  };


  /* =====================================================
     WINNERS
  ===================================================== */

  const winners = new Set(
    (winnat || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  );


  /* =====================================================
     RENDER CARDS
  ===================================================== */

  const renderCards = (hand) => {
    return hand.map((c, i) => (
      <img
        key={i}
        src={`/v91/static/front/img/cards/${c}.jpg`}
        alt={c}
        className="teen8-result-card"
      />
    ));
  };


  /* =====================================================
     PLAYER
  ===================================================== */

  const Player = ({ n }) => {
    const hand = getHand(n);

    const isWinner = winners.has(String(n));

    return (
      <div
        className={`teen8-result-player ${
          isWinner ? "teen8-result-player-winner" : ""
        }`}
      >

        {/* PLAYER NUMBER */}
        <div className="teen8-result-player-number">
          {n}
        </div>


        {/* CARDS */}
        <div className="teen8-result-cards">
          {renderCards(hand)}
        </div>


        {/* WINNER IMAGE */}
        {isWinner && (
          <div className="teen8-result-winner">
            <img
              src="https://cdn.926assets.com/wver/v240/static/front/img/winner.png"
              alt="Winner"
            />
          </div>
        )}

      </div>
    );
  };


  /* =====================================================
     DEALER
  ===================================================== */

  const Dealer = () => {
    const hand = getDealer();

    return (
      <div className="teen8-result-dealer">

        <div className="teen8-result-dealer-title">
          D
        </div>

        <div className="teen8-result-cards">
          {renderCards(hand)}
        </div>

      </div>
    );
  };


  /* =====================================================
     RESULT DESCRIPTION
  ===================================================== */

  const parts = (rdesc || "")
    .split("#")
    .filter(Boolean);

  const winnersText = parts[0]?.trim();

  const pairPlusText = parts[1]?.trim();

  const totalLines = (parts[2] || "")
    .split("~")
    .map((s) => s.trim())
    .filter(Boolean);

  const dealerLine = parts[3]?.trim();


  return (
    <div className="teen8-result-root">

      {/* =================================================
          MAIN RESULT LAYOUT
      ================================================= */}

      <div className="teen8-result-layout">


        {/* =================================================
            CARDS SECTION
        ================================================= */}

        <div className="teen8-result-cards-section">

          <div className="teen8-result-players-row">

            {/* PLAYER 1 */}
            <Player n={1} />

            {/* PLAYER 2 */}
            <Player n={2} />

            {/* PLAYER 3 */}
            <Player n={3} />

            {/* PLAYER 4 */}
            <Player n={4} />

            {/* PLAYER 5 */}
            <Player n={5} />

            {/* PLAYER 6 */}
            <Player n={6} />

            {/* PLAYER 7 */}
            <Player n={7} />

            {/* PLAYER 8 */}
            <Player n={8} />

            {/* DEALER */}
            <Dealer />

          </div>

        </div>


        {/* =================================================
            RESULT INFORMATION
        ================================================= */}

        <div className="teen8-result-info">

          {winnersText && (
            <div className="teen8-result-info-row">
              <span className="teen8-result-info-label">
                Winner
              </span>

              <span className="teen8-result-info-value">
                {winnersText.replace(/\s+/g, " ")}
              </span>
            </div>
          )}


          {pairPlusText && (
            <div className="teen8-result-info-row">
              <span className="teen8-result-info-label">
                Pair Plus
              </span>

              <span className="teen8-result-info-value">
                {pairPlusText}
              </span>
            </div>
          )}


          {totalLines.length > 0 && (
            <>

              <div className="teen8-result-info-row">
                <span className="teen8-result-info-label">
                  Total
                </span>

                <span className="teen8-result-info-value">
                  {totalLines[0]}
                </span>
              </div>


              {totalLines.slice(1).map(
                (line, i) => (
                  <div
                    className="teen8-result-info-row teen8-result-total-row"
                    key={i}
                  >
                    <span className="teen8-result-info-label"></span>

                    <span className="teen8-result-info-value">
                      {line}
                    </span>
                  </div>
                )
              )}

            </>
          )}


          {dealerLine && (
            <div className="teen8-result-info-row">

              <span className="teen8-result-info-label">
                Dealer
              </span>

              <span className="teen8-result-info-value">
                {dealerLine.replace(
                  /^\s*\*Dealer\s*:\s*/i,
                  ""
                )}
              </span>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Teen8;