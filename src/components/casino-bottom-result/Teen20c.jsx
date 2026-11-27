"use client";

import React from "react";
import "./casino-bottom-result.css";

const label = {
  trap: ["Main", "Seven", "Picture Card"],
  teen6: ["Winner", "Suit", "Odd/Even", "Cards", "Under/Over"],
  teen20: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  teen20v1: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  tteen20: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  pteen20: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  teen: ["Winner", "Suit", "Odd/Even", "Consecutive"],
  tteen: ["Winner", "Suit", "Odd/Even", "Consecutive"],
  pteen: ["Winner", "Suit", "Odd/Even", "Consecutive"],
  teen32: ["Winner"],
  teen33: ["Winner"],
  teen62: ["Winner", "Suit", "Odd/Even", "Consecutive"],
  teen20c: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  teen3: ["Winner"],
  teen20b: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  teenmuf: ["Winner", "Top 9", "M Baccarat"],
  teensin: ["Winner", "High Card", "Pair", "Color Plus", "Lucky 9"],
  patti2: ["Winner", "Mini Baccarat", "Total", "Color Plus"],
};

const Teen20c = ({ data, gameType }) => {
  if (!data) return null;

  const cards = data.card?.split(",") || [];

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

  const cardBase = "/v91/static/front/img/cards/";

  const winnerImage =
    "https://wver.sprintstaticdata.com/v239/static/front/img/winner.png";

  const renderCard = (card, index) => {
    if (
      !card ||
      card === "1" ||
      card === "0" ||
      card === "-" ||
      card.trim() === ""
    ) {
      return null;
    }

    return (
      <img
        key={`${card}-${index}`}
        src={`${cardBase}${card}.jpg`}
        alt={`Card ${card}`}
        className="teen20c-result-card"
      />
    );
  };

  const renderWinner = () => {
    return (
      <img
        src={winnerImage}
        alt="Winner"
        className="teen20c-winner-image"
      />
    );
  };

  const parts = data.rdesc?.split("#") || [];

  return (
    <>
      <div className="row mt-2 teen20c-result-row">
        <div className="col-md-4 text-center teen20c-player">

          <div className="teen20c-player-wrapper">

            {/* Winner FIRST */}
            {data.winnat === "Player A" && (
              <div className="teen20c-winner">
                {renderWinner()}
              </div>
            )}

            {/* Player title + cards */}
            <div className="teen20c-player-details">

              <h4 className="teen20c-player-title">
                Player A
              </h4>

              <div className="teen20c-player-cards">
                {playerACards.map((card, index) =>
                  renderCard(card, index)
                )}
              </div>

            </div>

          </div>

        </div>
        <div className="col-md-4 text-center teen20c-player">

          <div className="teen20c-player-wrapper">

            {/* Winner FIRST */}
            {data.winnat === "Player B" && (
              <div className="teen20c-winner">
                {renderWinner()}
              </div>
            )}

            {/* Player title + cards */}
            <div className="teen20c-player-details">

              <h4 className="teen20c-player-title">
                Player B
              </h4>

              <div className="teen20c-player-cards">
                {playerBCards.map((card, index) =>
                  renderCard(card, index)
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4 teen20c-info">
          <div className="casino-result-desc">
            {label?.[gameType]?.map((item, index) => {
              const value = parts?.[index]?.replace("~", "\u00A0") || "";

              if (item === "3 Baccarat") {
                const match = value.match(/^(.*?)(\s*\(?A\s*:.*)$/i);

                if (match) {
                  return (
                    <React.Fragment key={index}>
                      {/* First row */}
                      <div className="casino-result-desc-item casino-teen6-result-desc-item">
                        <div>3 Baccarat:</div>
                        <div>{match[1].trim()}</div>
                      </div>

                      {/* Second row */}
                      <div className="casino-result-desc-item casino-teen6-result-desc-item">
                        <div></div>
                        <div>{match[2].trim()}</div>
                      </div>
                    </React.Fragment>
                  );
                }
              }

              return (
                <div
                  className="casino-result-desc-item casino-teen6-result-desc-item"
                  key={index}
                >
                  <div>{item}:</div>
                  <div>{value}</div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </>
  );
};

export default Teen20c;