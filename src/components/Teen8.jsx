
import React from "react";
import "./Teen8.css";
import BetLock from "./BetLock";
import {
  calculateExposure,
  formatProfitLoss,
} from "./casinoExposure";

const categories = ["Odds", "Pair Plus", "Total"];
const playerCount = 8;

const Teen8 = ({ data, onSelect, bookBet }) => {
  if (!data || !data?.sub) return null;

  const cardsRaw = data?.card?.split(",") || [];

  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  const CARD_BACK_URL =
    "https://cdn.926assets.com/wver/v240/static/front/img/cards/1.png";

  const players = Array.from({ length: playerCount }, (_, i) => {
    const cards = [
      cardsRaw[i],
      cardsRaw[i + playerCount + 1],
      cardsRaw[i + 2 + playerCount * 2],
    ].filter(Boolean);

    return {
      name: `Player ${i + 1}`,
      cards,

      odds: data.sub.find(
        (s) => s.nat === `Player ${i + 1}`
      ),

      pairPlus: data.sub.find(
        (s) => s.nat === `Pair Plus ${i + 1}`
      ),

      total: data.sub.find(
        (s) => s.nat === `Total ${i + 1}`
      ),
    };
  });

  // Get exposure using the same logic as the working component
  const getExposure = (odd) => {
    if (!odd) return undefined;

    const spot = spotsData?.sdata?.find(
      (item) => String(item?.sid) === String(odd?.sid)
    );

    if (spot?.profit !== undefined && spot?.profit !== null) {
      return spot.profit;
    }

    if (spot?.amount !== undefined && spot?.amount !== null) {
      return spot.amount;
    }

    return calculateExposure(
      odd,
      data.sub,
      bookBet?.bets
    );
  };

  const renderBetBox = (odd, type = "odds") => {
    const isSuspended =
      String(odd?.gstatus || "").toUpperCase() === "SUSPENDED";

    const exposure = getExposure(odd);

    return (
      <div
        key={`${odd?.sid ?? odd?.nat ?? type}`}
        className={`teen8-bet-box ${
          isSuspended ? "teen8-locked" : ""
        }`}
        onClick={() => {
          if (!odd || isSuspended) return;

          onSelect(
            {
              ...odd,
              otype: "back",
            },
            data
          );
        }}
      >
        {isSuspended && (
          <BetLock content={<div className="lock-img" />} />
        )}

        <div className="teen8-bet-content">
          <span className="teen8-odd">
            {type === "pair"
              ? odd?.nat ?? "-"
              : odd?.b ?? "-"}
          </span>

          {exposure !== undefined && exposure !== null && (
            <span
              className={`teen8-profit ${
                Number(exposure) >= 0
                  ? "text-success"
                  : "text-danger"
              }`}
            >
              {formatProfitLoss(exposure)}
            </span>
          )}
        </div>
      </div>
    );
  };

  const renderCard = (card, index) => (
    <img
      key={index}
      className="teen8-card"
      src={
        card === "1"
          ? CARD_BACK_URL
          : `/v91/static/front/img/cards/${card}.jpg`
      }
      alt={`card-${card}`}
    />
  );

  return (
    <div
      className="teen8-wrapper"
      style={{ marginTop: "5px" }}
    >
      {/* DESKTOP VIEW */}
      <div className="teen8-desktop-view">
        <div className="teen8-cards-row">
          {players.map((player, index) => (
            <div
              className="teen8-player-cards"
              key={player.name}
            >
              <div className="teen8-card-number">
                {index + 1}
              </div>

              <div className="teen8-cards">
                {player.cards.map(renderCard)}
              </div>
            </div>
          ))}
        </div>

        <div className="teen8-grid teen8-player-header-row">
          <div className="teen8-row-label1"></div>

          {players.map((player) => (
            <div
              className="teen8-player-header"
              key={player.name}
            >
              {player.name}
            </div>
          ))}
        </div>

        <div className="teen8-grid teen8-data-row">
          <div className="teen8-row-label">Odds</div>

          {players.map((player) =>
            renderBetBox(player.odds, "odds")
          )}
        </div>

        <div className="teen8-grid teen8-data-row">
          <div className="teen8-row-label">Pair Plus</div>

          {players.map((player) =>
            renderBetBox(player.pairPlus, "pair")
          )}
        </div>

        <div className="teen8-grid teen8-data-row">
          <div className="teen8-row-label">Total</div>

          {players.map((player) =>
            renderBetBox(player.total, "total")
          )}
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="teen8-mobile-view">
        <div className="teen8-mobile-header">
          <div className="teen8-mobile-player-title"></div>

          {categories.map((category) => (
            <div
              className="teen8-mobile-header-title"
              key={category}
            >
              {category}
            </div>
          ))}
        </div>

        {players.map((player) => (
          <div
            className="teen8-mobile-row"
            key={player.name}
          >
            <div className="teen8-mobile-player">
              <div className="teen8-mobile-player-name">
                {player.name}
              </div>

              <div className="teen8-mobile-cards">
                {player.cards.map((card, index) => (
                  <img
                    key={index}
                    className="teen8-mobile-card"
                    src={
                      card === "1"
                        ? CARD_BACK_URL
                        : `/v91/static/front/img/cards/${card}.jpg`
                    }
                    alt={`card-${card}`}
                  />
                ))}
              </div>
            </div>

            <div className="teen8-mobile-bet">
              {renderBetBox(player.odds, "odds")}
            </div>

            <div className="teen8-mobile-bet">
              {renderBetBox(player.pairPlus, "pair")}
            </div>

            <div className="teen8-mobile-bet">
              {renderBetBox(player.total, "total")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teen8;
