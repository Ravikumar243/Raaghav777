"use client";

import React from "react";
import "./casino-bottom-result.css";

const Cmeter1 = ({ data }) => {
  if (!data) return null;

  const { card, rdesc, winnat } = data;

  const cards = (card || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const [, points] = (rdesc || "").split("#");

  const results = [
    {
      name: "Fighter A",
      img: cards[0],
      winner: winnat === "Fighter A",
    },
    {
      name: "Fighter B",
      img: cards[1],
      winner: winnat === "Fighter B",
    },
  ];

  return (
    <div className="cmeter1-result">
      <div className="cmeter1-result-grid">

        {/* =================================================
            FIGHTER A
        ================================================= */}
        <div className="cmeter1-fighter cmeter1-fighter-a">

          {/* TROPHY + TITLE */}
          <div className="cmeter1-title-row">
            {results[0].winner && (
              <div className="cmeter1-winner-icon">
                <img
                  src="https://wver.sprintstaticdata.com/v238/static/front/img/winner.png"
                  alt="Winner"
                />
              </div>
            )}

            <div className="cmeter1-fighter-name">
              {results[0].name}
            </div>
          </div>

          {/* CARD */}
          <div className= {`cmeter1-card-wrapper ${results[0].winner ? "winner" : ""}`}>
            {results[0].img && (
              <img
                src={`/v91/static/front/img/cards/${results[0].img}.jpg`}
                alt={results[0].name}
                className="cmeter1-card"
              />
            )}
          </div>
        </div>


        {/* =================================================
            DIVIDER
        ================================================= */}
        <div className="cmeter1-divider"></div>


        {/* =================================================
            FIGHTER B
        ================================================= */}
        <div className="cmeter1-fighter cmeter1-fighter-b">

          {/* TROPHY + TITLE */}
          <div className="cmeter1-title-row">
            {results[1].winner && (
              <div className="cmeter1-winner-icon">
                <img
                  src="https://wver.sprintstaticdata.com/v238/static/front/img/winner.png"
                  alt="Winner"
                />
              </div>
            )}

            <div className="cmeter1-fighter-name">
              {results[1].name}
            </div>
          </div>

          {/* CARD */}
          <div className={`cmeter1-card-wrapper  ${results[1].winner ? "winner" : ""}`}>
            {results[1].img && (
              <img
                src={`/v91/static/front/img/cards/${results[1].img}.jpg`}
                alt={results[1].name}
                className="cmeter1-card"
              />
            )}
          </div>
        </div>


        {/* =================================================
            WINNER / POINTS
        ================================================= */}
        <div className="cmeter1-result-desc">

          <div className="cmeter1-desc-row">
            <span>Winner</span>
            <strong>{winnat}</strong>
          </div>

          <div className="cmeter1-desc-row">
            <span>Points</span>
            <strong>{points}</strong>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Cmeter1;