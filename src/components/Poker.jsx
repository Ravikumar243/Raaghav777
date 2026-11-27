
import React from "react";
import "./Poker.css";
import BetLock from "./BetLock";
import { calculateExposure, formatProfitLoss } from "./casinoExposure";


const Poker = ({ data, onSelect, bookBet, cards = [] }) => {
  if (!data || !data?.sub) return null;

  const CARD_BACK_URL =
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png";

  const getCardImage = (card) =>
    card === "1"
      ? CARD_BACK_URL
      : `/v91/static/front/img/cards/${card}.jpg`;

  const playerACards = Array.isArray(cards)
    ? cards.slice(0, 2)
    : [];

  const playerBCards = Array.isArray(cards)
    ? cards.slice(2, 4)
    : [];

  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  const getSub = (nat) =>
    data?.sub?.find((item) => item?.nat === nat);

  const playerA = getSub("Player A");
  const playerB = getSub("Player B");

  const playerA2Card = getSub("Player A 2 card Bonus");
  const playerA7Card = getSub("Player A 7 card bonus");

  const playerB2Card = getSub("Player B 2 card Bonus");
  const playerB7Card = getSub("Player B 7 card bonus");

  // Get exposure using the same logic as the working component
  const getExposure = (item) => {
    if (!item) return undefined;

    const spot = spotsData?.sdata?.find(
      (d) => String(d?.sid) === String(item?.sid)
    );

    // Prefer amount (same as working component)
    if (spot?.amount !== undefined && spot?.amount !== null) {
      return spot.amount;
    }

    // Fallback to profit only if amount is missing
    if (spot?.profit !== undefined && spot?.profit !== null) {
      return spot.profit;
    }

    return calculateExposure(item, data?.sub, bookBet?.bets);
  };

  // Reusable exposure display
  const Book = ({ player, className = "" }) => {
    const amount = getExposure(player);

    if (amount === undefined || amount === null) {
      return null;
    }

    return (
      <span
        className={`poker-book ${Number(amount) >= 0
          ? "poker-book-profit"
          : "poker-book-loss"
          } ${className}`}
      >
        {formatProfitLoss(amount)}
      </span>
    );
  };

  const BetBox = ({ player, type }) => {
    const value = type === "back" ? player?.b : player?.l;

    const isSuspended =
      String(player?.gstatus || "").toUpperCase() === "SUSPENDED";

    return (
      <div
        className={`poker-bet-box ${type === "back" ? "poker-back" : "poker-lay"
          } ${isSuspended ? "poker-suspended" : ""}`}
        onClick={() => {
          if (!player || isSuspended) return;
          onSelect({ ...player, otype: type }, data);
        }}
      >
        {isSuspended && (
          <BetLock content={<div className="lock-img" />} />
        )}

        <div className="poker-bet-content">
          <span className="poker-odd">{value ?? 0}</span>
          {/* Removed amount from inside BetBox – it was too cramped */}
        </div>
      </div>
    );
  };

  // Bonus bet box
  const BonusBox = ({ player, title }) => {
    const isSuspended =
      !player ||
      String(player?.gstatus || "").toUpperCase() === "SUSPENDED";

    return (
      <div
        className={`poker-bonus-box ${isSuspended ? "poker-suspended" : ""
          }`}
        onClick={() => {
          if (!player || isSuspended) return;

          onSelect(
            {
              ...player,
              otype: "back",
            },
            data
          );
        }}
      >
        {isSuspended && (
          <BetLock content={<div className="lock-img" />} />
        )}

        <span className="poker-bonus-title">{title}</span>

        {player && <Book player={player} />}
      </div>
    );
  };

  return (
    <div className="poker-layout">
      {/* PLAYER A */}

      {/* PLAYER A */}
      <div className="poker-player-side poker-a">
        <div className="poker-player-main">
          <div className="poker-player-name">
            <span>Player A</span>
          </div>

          <div className="poker-bets">
            <BetBox player={playerA} type="back" />
            <BetBox player={playerA} type="lay" />
          </div>
        </div>

        {/* Amount below the back/lay boxes */}
        <div className="poker-player-book">
          <Book player={playerA} />
        </div>

        <div className="poker-bonus-row">
          <BonusBox player={playerA2Card} title="2 Card Bonus" />
          <BonusBox player={playerA7Card} title="7 Card Bonus" />
        </div>
      </div>


      {/* CENTER */}
      <div className="poker-center-box">
        {/* DESKTOP CENTER */}
        <div className="poker-desktop-center">
          <div className="poker-title">
            <img
              src="https://cdn.926assets.com/wver/v240/static/front/img/poker.png"
              alt="Poker"
            />
          </div>

          <div className="poker-center-header">
            <div className="poker-center-player player-a-text">
              <span>Player</span>
              <b>A</b>
            </div>

            <div className="poker-center-player player-b-text">
              <span>Player</span>
              <b>B</b>
            </div>
          </div>

          <div className="poker-cards">
            {/* PLAYER A CARDS */}
            <div className="poker-card-stack">
              {playerACards.map((card, index) => (
                <div
                  className="poker-card"
                  key={`player-a-${card}-${index}`}
                >
                  <img
                    src={getCardImage(card)}
                    alt={
                      card === "1"
                        ? "Player A hidden card"
                        : `Player A card ${card}`
                    }
                  />
                </div>
              ))}
            </div>

            {/* PLAYER B CARDS */}
            <div className="poker-card-stack">
              {playerBCards.map((card, index) => (
                <div
                  className="poker-card"
                  key={`player-b-${card}-${index}`}
                >
                  <img
                    src={getCardImage(card)}
                    alt={
                      card === "1"
                        ? "Player B hidden card"
                        : `Player B card ${card}`
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE CENTER */}
        <div className="poker-mobile-center">
          <div className="poker-mobile-title">
            <img
              src="https://cdn.926assets.com/wver/v240/static/front/img/poker.png"
              alt="Poker"
            />
          </div>

          {/* PLAYER A */}
          <div className="poker-mobile-player player-a-mobile">
            <div className="poker-mobile-player-name">
              Player A
            </div>

            <div className="poker-mobile-cards">
              {playerACards.map((card, index) => (
                <div
                  className="poker-mobile-card"
                  key={`mobile-player-a-${card}-${index}`}
                >
                  <img
                    src={getCardImage(card)}
                    alt={
                      card === "1"
                        ? "Player A hidden card"
                        : `Player A card ${card}`
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* PLAYER B */}
          <div className="poker-mobile-player player-b-mobile">
            <div className="poker-mobile-player-name">
              Player B
            </div>

            <div className="poker-mobile-cards">
              {playerBCards.map((card, index) => (
                <div
                  className="poker-mobile-card"
                  key={`mobile-player-b-${card}-${index}`}
                >
                  <img
                    src={getCardImage(card)}
                    alt={
                      card === "1"
                        ? "Player B hidden card"
                        : `Player B card ${card}`
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PLAYER B */}

      {/* PLAYER B */}
      <div className="poker-player-side poker-b">
        <div className="poker-player-main">
          <div className="poker-player-name">
            <span>Player B</span>
          </div>

          <div className="poker-bets">
            <BetBox player={playerB} type="back" />
            <BetBox player={playerB} type="lay" />
          </div>
        </div>

        {/* Amount below the back/lay boxes */}
        <div className="poker-player-book">
          <Book player={playerB} />
        </div>

        <div className="poker-bonus-row">
          <BonusBox player={playerB2Card} title="2 Card Bonus" />
          <BonusBox player={playerB7Card} title="7 Card Bonus" />
        </div>
      </div>

    </div>
  );
};

export default Poker;
