import React, { useState } from "react";
import "./Poker6.css";
import BetLock from "./BetLock";

const Poker6 = ({ onSelect, data, bookBet }) => {
  const [activeTab, setActiveTab] = useState("hands");
  if (!data || !data.sub) return null;

  /* =========================================================
     SUITS
     ========================================================= */

  const suitMap = {
    D: "♦",
    H: "♥",
    C: "♣",
    S: "♠",
  };

  /* =========================================================
     FORMAT CARD
     
     API examples:
     5C
     6H
     JD
     10S
     ========================================================= */

  const formatCard = (raw) => {
    if (!raw) return null;

    const value = String(raw)
      .trim()
      .toUpperCase()
      .replace(/[-_\s]/g, "");

    // Supports:
    // 5C
    // 6H
    // JD
    // 10S
    // 5CH
    // 6HS
    // etc.
    const match = value.match(/^(10|[2-9JQKA])([CDHS])/);

    if (!match) {
      return null;
    }

    const rank = match[1];
    const suitCode = match[2];

    return {
      rank,
      suit: suitMap[suitCode],
    };
  };

  const getPlayerValue = (name) => {
    const item = data.sub.find((s) => s.nat === name);

    if (!item) {
      return { profitLoss: undefined };
    }

    const bets = (bookBet?.bets || []).filter(
      (bet) =>
        String(bet.sectionId) === String(item.sid)
    );

    if (bets.length === 0) {
      return { ...item, profitLoss: undefined };
    }

    const profitLoss = bets.reduce(
      (sum, bet) => sum - Number(bet.amount || 0),
      0
    );

    return {
      ...item,
      profitLoss,
    };
  };

  /* =========================================================
     PROFIT / LOSS
     ========================================================= */

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  /* =========================================================
     CARDS
     ========================================================= */

  const cardsRaw =
    typeof data.card === "string"
      ? data.card.split(",").map((item) => item.trim()).filter(Boolean)
      : [];

  /*
   * IMPORTANT:
   *
   * If data.card is empty:
   *     cards are NOT opened
   *
   * If data.card has values:
   *     cards are opened
   */

  const isCardOpen = cardsRaw.length > 0;

  /* =========================================================
     PLAYERS
     ========================================================= */

  const playerCount = 6;
  const maxCardsPerPlayer = 2;

  const players = Array.from(
    { length: playerCount },
    (_, i) => ({
      name: `Player ${i + 1}`,
      cards: [],
      ...getPlayerValue(`Player ${i + 1}`),
    })
  );

  /*
   * Only populate cards when cards are actually available.
   */

  if (isCardOpen) {
    cardsRaw.forEach((rawCard, index) => {
      const playerIndex = index % playerCount;

      if (
        players[playerIndex].cards.length <
        maxCardsPerPlayer
      ) {
        const card = formatCard(rawCard);

        if (card) {
          players[playerIndex].cards.push(card);
        }
      }
    });
  }

  /* =========================================================
     PATTERN
     ========================================================= */

  const patternNames = [
    "High Card",
    "Three of a Kind",
    "Full House",
    "Pair",
    "Straight",
    "Four of a Kind",
    "Two Pair",
    "Flush",
    "Straight Flush",
  ];

  const pattern = patternNames.map((name) => ({
    name,
    ...getPlayerValue(name),
  }));

  /* =========================================================
     CARD COMPONENT
     ========================================================= */

  const renderCard = (card, index) => {
    /*
     * If cards are NOT opened, ALWAYS show back.
     */

    if (!isCardOpen) {
      return (
        <span
          className="poker6-card-wrapper"
          key={index}
        >
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png"
            alt="Card Back"
            className="poker6-card-back"
          />
        </span>
      );
    }

    /*
     * Card is opened but this particular position
     * doesn't have a card.
     */

    if (!card) {
      return (
        <span
          className="poker6-card-wrapper"
          key={index}
        >
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png"
            alt="Card Back"
            className="poker6-card-back"
          />
        </span>
      );
    }

    const isRed =
      card.suit === "♥" ||
      card.suit === "♦";

    return (
      <span
        className="poker6-card-wrapper"
        key={index}
      >
        <span
          className={`poker6-card ${isRed ? "poker6-card-red" : ""
            }`}
        >
          <span className="poker6-card-rank">
            {card.rank}
          </span>

          <span className="poker6-card-suit">
            {card.suit}
          </span>
        </span>
      </span>
    );
  };

  /* =========================================================
     PLAYER BOX
     ========================================================= */

  const renderPlayerBox = (player) => {
    const suspended =
      player?.gstatus === "SUSPENDED";

    /*
     * Always create exactly 2 positions.
     */

    const playerCards = [
      player?.cards?.[0] || null,
      player?.cards?.[1] || null,
    ];

    return (
      <div
        className="poker6-player-wrapper"
        key={player.name}
      >
        {/* PLAYER TITLE */}

        <div className="poker6-player-title">
          {player.name}
        </div>

        {/* PLAYER BOX */}

        <div
          className={`poker6-player-row ${suspended ? "poker6-locked" : ""
            }`}
          onClick={() =>
            !suspended &&
            onSelect(
              {
                ...player,
                otype: "back",
              },
              data
            )
          }
        >

          {/* CARDS */}

          <div className="poker6-player-info poker6-card-layer">
            <div className="poker6-cards">
              {playerCards.map(renderCard)}
            </div>
          </div>

          {/* VALUE */}

          <div className="poker6-value-section">
            <div className="poker6-player-value">
              {player?.b ?? "0"}
            </div>

            {player?.profitLoss !== undefined && (
              <span
                className={`${player?.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                  } market-book casino-nation-book`}
              >
                {formatProfitLoss(
                  player?.profitLoss
                )}
              </span>
            )}
          </div>

          {/* LOCK */}

          {suspended && (
            <BetLock
              content={<div className="lock-img" />}
            />
          )}
        </div>
      </div>
    );
  };

  /* =========================================================
     PATTERN BOX
     ========================================================= */

  const renderPatternBox = (pat) => {
    const suspended =
      pat?.gstatus === "SUSPENDED";

    return (
      <div
        className="poker6-pattern-wrapper"
        key={pat.name}
      >
        <div
          className={`poker6-pattern-row ${suspended ? "poker6-locked" : ""
            }`}
          onClick={() =>
            !suspended &&
            onSelect(
              {
                ...pat,
                otype: "back",
              },
              data
            )
          }
        >
          <div className="poker6-pattern-name">
            {pat.name}
          </div>

          <div className="poker6-value-section">
            <div className="poker6-player-value">
              {pat?.b ?? "0"}
            </div>

            {pat?.profitLoss !== undefined && (
              <span
                className={`${pat?.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                  } market-book casino-nation-book`}
              >
                {formatProfitLoss(
                  pat?.profitLoss
                )}
              </span>
            )}
          </div>

          {suspended && (
            <BetLock
              content={<div className="lock-img" />}
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className="poker6-container table-wrapper bg-table"
      style={{ marginTop: "5px" }}
    >

      {/* =====================================================
        MOBILE TABS
        ===================================================== */}

      <div className="poker6-mobile-tabs">
        <button
          type="button"
          className={`poker6-mobile-tab ${activeTab === "hands" ? "active" : ""
            }`}
          onClick={() => setActiveTab("hands")}
        >
          Hands
        </button>

        <button
          type="button"
          className={`poker6-mobile-tab ${activeTab === "pattern" ? "active" : ""
            }`}
          onClick={() => setActiveTab("pattern")}
        >
          Pattern
        </button>
      </div>


      {/* =====================================================
        HANDS
        DESKTOP + MOBILE
        ===================================================== */}

      <div
        className={`poker6-hands-section ${activeTab === "hands"
          ? "poker6-mobile-visible"
          : ""
          }`}
      >
        <div className="poker6-section-title">
          Hands
        </div>

        <div className="poker6-hands-grid">
          {players.map(renderPlayerBox)}
        </div>
      </div>


      {/* =====================================================
        PATTERN
        DESKTOP + MOBILE
        ===================================================== */}

      <div
        className={`poker6-pattern-section ${activeTab === "pattern"
          ? "poker6-mobile-visible"
          : ""
          }`}
      >
        <div className="poker6-section-title poker6-pattern-title">
          Pattern
        </div>

        <div className="poker6-pattern-grid">
          {pattern.map(renderPatternBox)}
        </div>
      </div>

    </div>
  );
};

export default Poker6;