
import React, { useState } from "react";
import "./CasinoVideoSection.css";

const CasinoVideoSection = ({
  gameURL,
  tvName,
  roundId,
  onClose,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Replace these with your actual card data
  const cards = [
    {
      value: "10",
      suit: "♠",
      type: "open",
    },
    {
      type: "back",
    },
    {
      type: "back",
    },
    {
      type: "back",
    },
    {
      type: "back",
    },
    {
      type: "back",
    },
  ];

  return (
    <div
      className={`casino-video-section ${
        isCollapsed ? "casino-video-collapsed" : ""
      }`}
    >
      {/* LEFT CARD PANEL */}
      <div className="casino-game-left-panel">

        {/* Header */}
        <div className="casino-game-left-header">
          <div className="casino-game-title">
            {tvName || "V VIP TEENPATTI 1-DAY"}
          </div>

          <div className="casino-game-round">
            Round ID: {roundId || "195260807182814"}
          </div>
        </div>

        {/* Cards Body */}
        <div className="casino-game-cards-body">
          <div className="casino-cards-container">

            {cards.map((card, index) => {
              if (card.type === "back") {
                return (
                  <div className="casino-playing-card" key={index}>
                    <div className="casino-card-back">
                      <div className="casino-card-back-inner">
                        ♢
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div className="casino-playing-card" key={index}>
                  <div className="casino-card-front">
                    <div className="casino-card-number">
                      {card.value}
                    </div>

                    <div className="casino-card-suit">
                      {card.suit}
                    </div>
                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* Collapse Button */}
        <button
          type="button"
          className="casino-collapse-button"
          onClick={() => setIsCollapsed((prev) => !prev)}
        >
          {isCollapsed ? "»" : "||"}
        </button>
      </div>

      {/* RIGHT VIDEO */}
      <div className="casino-video-right">

        <div className="casino-video-header">
          <div>
            <div className="casino-video-header-title">
              {tvName || "Live Game"}
            </div>

            <div className="casino-video-header-round">
              Round ID: {roundId || "-"}
            </div>
          </div>

          <button
            type="button"
            className="casino-video-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {gameURL && (
          <iframe
            src={gameURL}
            title={tvName || "Live Casino Game"}
            className="casino-video-iframe"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        )}

      </div>
    </div>
  );
};

export default CasinoVideoSection;