
import React from "react";
import BetLock from "./BetLock";
import "./cardsection.css";
import {
  calculateExposure,
  formatProfitLoss,
  isBetOnRunner,
} from "./casinoExposure";

const Ab20 = ({ data, onSelect, bookBet }) => {
  const andarCards =
    data?.sub?.filter((item) => item.nat?.includes("Andar")) || [];

  const baharCards =
    data?.sub?.filter((item) => item.nat?.includes("Bahar")) || [];

  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  const getProfitLoss = (card) => {
    if (!card) return undefined;

    const bets = bookBet?.bets || [];

    const hasBetOnCard = bets.some((bet) =>
      isBetOnRunner(bet, card)
    );

    if (!hasBetOnCard) return undefined;

    const spot = spotsData?.sdata?.find(
      (item) => String(item?.sid) === String(card?.sid)
    );

    if (spot?.amount !== undefined && spot?.amount !== null) {
      return spot.amount;
    }

    return calculateExposure(card, data?.sub || [], bets);
  };

  const renderCards = (cards, type) => {
    return cards.map((card, index) => {
      const profitLoss = getProfitLoss(card);

      const isSuspended =
        type === "andar"
          ? data?.ares === "" && card?.gstatus === "SUSPENDED"
          : data?.bres === "" && card?.gstatus === "SUSPENDED";

      const result =
        type === "andar" ? data?.ares : data?.bres;

      const showCard =
        card?.gstatus === "OPEN"
          ? index + 1
          : result?.length > 0 &&
            result
              .split(",")
              .map(String)
              .includes(String(card.sid))
          ? index + 1
          : 0;

      return (
        <div
          className="ab20-card-item position-relative"
          key={card.sid || index}
        >
          <div className="ab20-card-value">{card?.l}</div>

          <div
            className={`ab20-card-wrapper ${
              isSuspended ? "" : "ab20-cursor-pointer"
            }`}
            onClick={() => {
              if (isSuspended) return;

              onSelect(
                { ...card, otype: type },
                data
              );
            }}
          >
            <img
              src={
                showCard > 0
                  ? `https://wver.sprintstaticdata.com/v238/static/front/img/andar-bahar-cards/${showCard}.png`
                  : "https://wver.sprintstaticdata.com/v238/static/front/img/andar-bahar-cards/0.png"
              }
              alt={card?.nat || "card"}
              className="ab20-card-image"
            />

            {isSuspended && type === "bahar" && (
              <div className="ab20-card-lock">
                <BetLock content={<div className="ab20-lock-img" />} />
              </div>
            )}
          </div>

          <div className="ab20-profit-loss">
            {profitLoss !== undefined && profitLoss !== null && (
              <span
                className={`${
                  Number(profitLoss) >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book mx-auto`}
              >
                {formatProfitLoss(profitLoss)}
              </span>
            )}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="ab20-main">

      {/* ANDAR */}
      <div className="ab20-section">
        <div className="ab20-title ab20-andar-title">
          Andar
        </div>

        <div className="ab20-cards">
          {renderCards(andarCards, "andar")}
        </div>
      </div>

      {/* BAHAR */}
      <div className="ab20-section">
        <div className="ab20-title ab20-bahar-title">
          Bahar
        </div>

        <div className="ab20-cards">
          {renderCards(baharCards, "bahar")}
        </div>
      </div>

    </div>
  );
};

export default Ab20;
