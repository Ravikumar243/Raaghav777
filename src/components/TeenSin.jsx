import React from "react";
import "./TeenSin.css";
import BetLock from "./BetLock";

const TeenSin = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const getBet = (nat) => {
    const item = data?.sub?.find((x) => x.nat === nat);

    if (!item) return { profitLoss: undefined };

    const bets = (bookBet?.bets || []).filter(
      (bet) => bet.sectionId == item?.sid
    );

    let profitLoss;

    if (bets.length > 0) {
      if (nat === "Lucky 9") {
        profitLoss = bets.reduce(
          (sum, bet) =>
            sum +
            (bet.betType === "lay"
              ? -Number(bet.amount)
              : Number(bet.amount) *
                (parseFloat(bet.odds || bet.uRate || 0) - 1)),
          0
        );
      } else {
        profitLoss = bets.reduce(
          (sum, bet) => sum - Number(bet.amount),
          0
        );
      }
    }

    return { ...item, profitLoss };
  };

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  /* =========================================================
     PLAYER BET BOX
  ========================================================= */

  const renderPlayerBox = (nat) => {
    const bet = getBet(nat);
    const isSuspended = bet?.gstatus === "SUSPENDED";

    return (
      <div
        className={`teen29-bet-box ${
          isSuspended ? "teen29-bet-locked" : ""
        }`}
        onClick={() =>
          !isSuspended &&
          onSelect({ ...bet, otype: "back" }, data)
        }
      >
        {/* Suspended overlay */}
        {isSuspended && (
          <div className="teen29-lock-overlay">
            <BetLock content={<div className="lock-img" />} />
          </div>
        )}

        {/* Odds */}
        <span className="teen29-odds">
          {bet?.b}
        </span>

        {/* Profit / Loss */}
        {bet?.profitLoss !== undefined && (
          <span
            className={`teen29-profit-loss ${
              bet.profitLoss >= 0
                ? "text-success"
                : "text-danger"
            }`}
          >
            {formatProfitLoss(bet.profitLoss)}
          </span>
        )}
      </div>
    );
  };

const renderPlayerSection = (prefix, titleColor) => {
  const markets = [
    `Player ${prefix}`,
    `High Card ${prefix}`,
    `Pair ${prefix}`,
    `Color Plus ${prefix}`,
  ];

  const labels = [
    "WINNER",
    "HIGH CARD",
    "PAIR",
    "COLOR PLUS",
  ];

  return (
    <div className="teen29-player-section">

      {/* =================================================
          PLAYER TITLE
      ================================================= */}
      <div
        className="teen29-player-title"
        style={{ color: titleColor }}
      >
        Player {prefix}
      </div>

      {/* =================================================
          DESKTOP VERSION
          DO NOT CHANGE THIS
      ================================================= */}
      <div className="teen29-desktop-markets">

        {/* Labels in one row */}
        <div className="teen29-market-label-row">
          {labels.map((label) => (
            <div
              key={label}
              className="teen29-market-label"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Boxes in one row */}
        <div className="teen29-player-odds-row">
          {markets.map((market) => (
            <React.Fragment key={market}>
              {renderPlayerBox(market)}
            </React.Fragment>
          ))}
        </div>

      </div>

      {/* =================================================
          MOBILE VERSION
          TITLE + BOX TOGETHER
      ================================================= */}
      <div className="teen29-mobile-markets">

        {markets.map((market, index) => (
          <div
            className="teen29-mobile-market-item"
            key={market}
          >

            <div className="teen29-mobile-market-label">
              {labels[index]}
            </div>

            {renderPlayerBox(market)}

          </div>
        ))}

      </div>

    </div>
  );
};

 

  const lucky9 = getBet("Lucky 9");
  const isLucky9Suspended =
    lucky9?.gstatus === "SUSPENDED";

  return (
    <div
      className="baccarat29 lock-top bg-table"
      style={{ marginTop: "5px" }}
    >
      {/* =====================================================
          PLAYER A + PLAYER B
      ===================================================== */}

      <div className="teen29-players-wrapper">

        {renderPlayerSection("A", "#ff3d4d")}

        <div className="teen29-player-divider" />

        {renderPlayerSection("B", "#ffd21c")}

      </div>

      {/* =====================================================
          LUCKY 9
      ===================================================== */}

      <div className="teen29-lucky9-wrapper">

        {/* Lucky 9 Logo */}
        <div className="teen29-lucky9-logo">
          <img
            src="/v91/static/front/img/lucky9.png"
            alt="Lucky 9"
          />
        </div>

        {/* Back / Lay */}
        <div className="teen29-lucky9-boxes">

          {/* BACK */}
          <div
            className={`teen29-lucky9-box teen29-lucky9-back ${
              isLucky9Suspended
                ? "teen29-lucky9-locked"
                : ""
            }`}
            onClick={() =>
              !isLucky9Suspended &&
              onSelect(
                {
                  ...lucky9,
                  otype: "back",
                },
                data
              )
            }
          >
            {isLucky9Suspended && (
              <div className="teen29-lock-overlay">
                <BetLock
                  content={<div className="lock-img" />}
                />
              </div>
            )}

            <span className="teen29-lucky9-odds">
              {lucky9?.b}
            </span>
          </div>

          {/* LAY */}
          <div
            className={`teen29-lucky9-box teen29-lucky9-lay ${
              isLucky9Suspended
                ? "teen29-lucky9-locked"
                : ""
            }`}
            onClick={() =>
              !isLucky9Suspended &&
              onSelect(
                {
                  ...lucky9,
                  otype: "lay",
                },
                data
              )
            }
          >
            {isLucky9Suspended && (
              <div className="teen29-lock-overlay">
                <BetLock
                  content={<div className="lock-img" />}
                />
              </div>
            )}

            <span className="teen29-lucky9-odds">
              {lucky9?.l}
            </span>
          </div>

          {/* Profit Loss */}
          {lucky9?.profitLoss !== undefined && (
            <div className="teen29-lucky9-profit">
              <span
                className={
                  lucky9.profitLoss >= 0
                    ? "text-success"
                    : "text-danger"
                }
              >
                {formatProfitLoss(
                  lucky9.profitLoss
                )}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeenSin;