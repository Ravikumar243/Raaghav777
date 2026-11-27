import React from "react";
import { getSuitSymbol } from "@/libs/utils";
import BetLock from "./BetLock";
import "./Dt6.css";

const Dt6 = ({ data, onSelect, bookBet }) => {
  const sub = data?.sub || [];

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  /* =========================================================
     GET ODDS
  ========================================================= */

  const getOdds = (nat) => {
    const item = sub.find((item) => item.nat === nat);

    if (!item) {
      return {
        profitLoss: undefined,
      };
    }

    const bets = bookBet?.bets || [];

    /* =====================================================
       DRAGON / TIGER P&L
    ===================================================== */

    if (nat === "Dragon" || nat === "Tiger") {
      const group = ["Dragon", "Tiger"];

      let totalPL = 0;
      let hasBetsInGroup = false;

      for (const bet of bets) {
        const betItem = sub.find(
          (s) => s.sid === bet.sectionId
        );

        if (!betItem) continue;

        if (group.includes(betItem.nat)) {
          hasBetsInGroup = true;

          const betAmount = Number(bet.amount);

          const betOdds = parseFloat(
            bet.odds || bet.uRate || 0
          );

          if (betItem.nat === nat) {
            if (bet.betType === "lay") {
              totalPL -=
                betAmount * (betOdds - 1);
            } else {
              totalPL +=
                betAmount * (betOdds - 1);
            }
          } else {
            if (bet.betType === "lay") {
              totalPL += betAmount;
            } else {
              totalPL -= betAmount;
            }
          }
        }
      }

      const profitLoss = hasBetsInGroup
        ? totalPL
        : undefined;

      return {
        ...item,
        profitLoss,
      };
    }

    /* =====================================================
       OTHER MARKETS
    ===================================================== */

    const matchingBets = bets.filter(
      (bet) => bet.sectionId == item?.sid
    );

    if (matchingBets.length > 0) {
      const totalExposure = matchingBets.reduce(
        (sum, bet) =>
          sum - Number(bet.amount),
        0
      );

      return {
        ...item,
        profitLoss: totalExposure,
      };
    }

    return {
      ...item,
      profitLoss: undefined,
    };
  };

  /* =========================================================
     FORMAT P&L
  ========================================================= */

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) {
      return "";
    }

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  const renderProfitLoss = (odds) => {
    if (odds?.profitLoss === undefined || odds?.profitLoss === null) {
      return null;
    }

    return (
      <span
        className={`dt6-profit ${odds.profitLoss >= 0 ? "text-success" : "text-danger"
          }`}
      >
        {formatProfitLoss(odds.profitLoss)}
      </span>
    );
  };

  const renderLock = () => {
    return (
      <div className="dt6-lock">
        <BetLock
          content={<div className="lock-img" />}
        />
      </div>
    );
  };

  const renderMainMarket = (side) => {
    const odds = getOdds(side);

    const backSuspended = odds?.gstatus === "SUSPENDED";
    const laySuspended = odds?.gstatus === "SUSPENDED";

    const isDragon = side === "Dragon";

    const handleBet = (type) => {
      const isSuspended =
        type === "back"
          ? backSuspended
          : laySuspended;

      if (isSuspended) return;

      onSelect(
        {
          ...odds,
          otype: type,
        },
        data
      );
    };

    return (
      <div
        className={`dt6-main-market ${isDragon
          ? "dt6-dragon-market"
          : "dt6-tiger-market"
          } ${odds?.profitLoss !== undefined && odds?.profitLoss !== null
            ? "dt6-has-profit"
            : ""
          }`}
      >

        {/* ============================================
          DRAGON / TIGER NAME
      ============================================ */}

        <div className="dt6-main-name">
          {side}
        </div>



        <div
          className={`dt6-main-cell ${backSuspended
            ? "dt6-suspended"
            : ""
            }`}
          onClick={() => handleBet("back")}
        >

          <div className="dt6-main-cell-content">

            <span className="dt6-main-cell-value">
              {odds?.b ?? "-"}
            </span>



          </div>

          {/* ONLY BACK BOX LOCK */}

          {backSuspended && (
            <div className="dt6-lock">
              <BetLock
                content={
                  <div className="lock-img" />
                }
              />
            </div>
          )}

        </div>


        {/* ============================================
          LAY BOX
      ============================================ */}

        <div
          className={`dt6-main-cell dt6-lay-cell ${laySuspended
            ? "dt6-suspended"
            : ""
            }`}
          onClick={() => handleBet("lay")}
        >

          <div className="dt6-main-cell-content">

            <span className="dt6-main-cell-value">
              {odds?.l ?? "0"}
            </span>

          </div>

          {/* ONLY LAY BOX LOCK */}

          {laySuspended && (
            <div className="dt6-lock">
              <BetLock
                content={
                  <div className="lock-img" />
                }
              />
            </div>
          )}

        </div>

        {odds?.profitLoss !== undefined && (
          <span
            className={`dt6-profit ${odds.profitLoss >= 0
              ? "text-success"
              : "text-danger"
              }`}
          >
            {formatProfitLoss(
              odds.profitLoss
            )}
          </span>
        )}

      </div>
    );
  };

  const renderPairBox = () => {
    const odds = getOdds("Pair");
    const hasProfit = odds?.profitLoss !== undefined &&
      odds?.profitLoss !== null;

    const isSuspended = odds?.gstatus === "SUSPENDED";

    return (
      <div
        className={`dt6-pair-wrapper ${hasProfit ? "dt6-pair-has-profit" : ""
          }`}
      >
        <div className="dt6-pair-label">Pair</div>

        <div className="dt6-pair-content">
          <div
            className={`dt6-pair-value-box ${isSuspended ? "dt6-suspended" : ""
              }`}
            onClick={() => {
              if (isSuspended) return;
              onSelect({ ...odds, otype: "back" }, data);
            }}
          >
            <span className="dt6-pair-value">
              {odds?.b ?? "-"}
            </span>

            {isSuspended && renderLock()}
          </div>

          {hasProfit && renderProfitLoss(odds)}
        </div>
      </div>
    );
  };



  const renderFirstBetRow = (side) => {
    const even = getOdds(`${side} Even`);
    const odd = getOdds(`${side} Odd`);
    const red = getOdds(`${side} Red`);
    const black = getOdds(`${side} Black`);





    const renderBetBox = (odds, label = "", content = null) => {
      const isSuspended = odds?.gstatus === "SUSPENDED";

      return (
        <div className="dt6-bet-wrapper">
          <div
            className={`dt6-small-bet ${isSuspended ? "dt6-suspended" : ""
              }`}
            onClick={() => {
              if (isSuspended) return;
              onSelect({ ...odds, otype: "back" }, data);
            }}
          >
            {content ? (
              <div className="dt6-card-icons">{content}</div>
            ) : (
              <span className="dt6-small-bet-label">{label}</span>
            )}

            {renderProfitLoss(odds)}

            {isSuspended && renderLock()}
          </div>
        </div>
      );
    };



    return (
      <div className="dt6-market-content">

        {/* =================================================
            ODDS
        ================================================= */}

        <div className="dt6-four-column">

          <div className="dt6-odds-value">
            {even?.b ?? "-"}
          </div>

          <div className="dt6-odds-value">
            {odd?.b ?? "-"}
          </div>

          <div className="dt6-odds-value">
            {red?.b ?? "-"}
          </div>

          <div className="dt6-odds-value">
            {black?.b ?? "-"}
          </div>

        </div>

        {/* =================================================
            BET BOXES
        ================================================= */}

        <div className="dt6-four-column">

          {/* EVEN */}

          {renderBetBox(
            even,
            "Even"
          )}

          {/* ODD */}

          {renderBetBox(
            odd,
            "Odd"
          )}

          {/* RED / BLACK ICON GROUP */}

          {renderBetBox(
            red,
            "",
            <>
              <span className="card-black">
                <img src="https://cdn.926assets.com/wver/v240/static/front/img/cards/spade.png" alt="" />
              </span>

              <span className="card-black">
                <img src="https://cdn.926assets.com/wver/v240/static/front/img/cards/club.png" alt="" />
              </span>
            </>
          )}

          {renderBetBox(
            black,
            "",
            <>
              <span className="card-red">
                <img src="https://cdn.926assets.com/wver/v240/static/front/img/cards/heart.png" alt="" />
              </span>

              <span className="card-red">
                <img src="https://cdn.926assets.com/wver/v240/static/front/img/cards/diamond.png" alt="" />
              </span>
            </>
          )}

        </div>
      </div>
    );
  };

  /* =========================================================
     SUIT SECTION
  ========================================================= */

  const renderSuitSection = (side) => {
    const suits = [
      "Spade",
      "Heart",
      "Club",
      "Diamond",
    ];

    return (
      <div className="dt6-suit-section">

        {/* =================================================
            SUIT SYMBOLS
        ================================================= */}

        <div className="dt6-suit-header">

          {suits.map((suit) => (
            <div
              key={suit}
              className={`dt6-suit-title ${suit === "Heart" ||
                suit === "Diamond"
                ? "card-red"
                : "card-black"
                }`}
            >
              {getSuitSymbol(suit)}
            </div>
          ))}

        </div>

        {/* =================================================
            SUIT ODDS
        ================================================= */}

        <div className="dt6-suit-row">

          {suits.map((suit) => {
            const odds = getOdds(
              `${side} ${suit}`
            );

            const isSuspended =
              odds?.gstatus === "SUSPENDED";

            return (
              <div
                key={suit}
                className={`dt6-suit-cell ${isSuspended ? "dt6-suspended" : ""
                  }`}
                onClick={() => {
                  if (isSuspended) return;

                  onSelect({ ...odds, otype: "back" }, data);
                }}
              >
                <span className="dt6-suit-value">
                  {odds?.b ?? "-"}
                </span>

                {renderProfitLoss(odds)}

                {isSuspended && renderLock()}
              </div>
            );
          })}

        </div>
      </div>
    );
  };

  /* =========================================================
     MAIN JSX
  ========================================================= */

  return (
    <div
      className="dt6-container"
      style={{
        marginTop: "5px",
      }}
    >

      {/* =====================================================
        TOP
        DRAGON | PAIR | TIGER
    ===================================================== */}

      <div className="dt6-top">

        {renderMainMarket("Dragon")}

        {renderPairBox()}

        {renderMainMarket("Tiger")}

      </div>


      {/* =====================================================
        DESKTOP
    ===================================================== */}

      <div className="dt6-desktop-markets">

        <div className="dt6-two-section">

          <div className="dt6-half-section">

            <div className="dt6-section-title dragon">
              Dragon
            </div>

            {renderFirstBetRow("Dragon")}

          </div>

          <div className="dt6-half-section">

            <div className="dt6-section-title tiger">
              Tiger
            </div>

            {renderFirstBetRow("Tiger")}

          </div>

        </div>


        <div className="dt6-two-section">

          <div className="dt6-half-section">
            {renderSuitSection("Dragon")}
          </div>

          <div className="dt6-half-section">
            {renderSuitSection("Tiger")}
          </div>

        </div>

      </div>


      {/* =====================================================
        MOBILE
        DRAGON → TIGER
    ===================================================== */}

      <div className="dt6-mobile-markets">

        <div className="dt6-mobile-side">

          <div className="dt6-section-title dragon">
            Dragon
          </div>

          {renderFirstBetRow("Dragon")}

          {renderSuitSection("Dragon")}

        </div>


        <div className="dt6-mobile-side">

          <div className="dt6-section-title tiger">
            Tiger
          </div>

          {renderFirstBetRow("Tiger")}

          {renderSuitSection("Tiger")}

        </div>

      </div>

    </div>
  );
};

export default Dt6;