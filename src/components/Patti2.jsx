import React from "react";
import BetLock from "./BetLock";
import "./Patti2.css";

const Patti2 = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const getItem = (name) => {
    const item = data?.sub?.find((x) => x.nat === name);

    if (!item) return { profitLoss: undefined };

    const bets = bookBet?.bets || [];

    if (name === "Player A" || name === "Player B") {
      const group = ["Player A", "Player B"];

      let totalPL = 0;
      let hasBetsInGroup = false;

      for (const bet of bets) {
        const betItem = data?.sub?.find(
          (s) => s.sid === bet.sectionId
        );

        if (!betItem) continue;

        if (group.includes(betItem.nat)) {
          hasBetsInGroup = true;

          const betAmount = Number(bet.amount);
          const betOdds = parseFloat(
            bet.odds || bet.uRate || 0
          );

          if (betItem.nat === name) {
            if (bet.betType === "lay") {
              totalPL -= betAmount * (betOdds - 1);
            } else {
              totalPL += betAmount * (betOdds - 1);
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

      return { ...item, profitLoss };
    } else if (
      name === "Total A" ||
      name === "Total B"
    ) {
      const matchingBets = bets.filter(
        (bet) => bet.sectionId == item?.sid
      );

      if (matchingBets.length > 0) {
        const profitLoss = matchingBets.reduce(
          (sum, bet) =>
            sum +
            (bet.betType === "lay"
              ? -Number(bet.amount)
              : Number(bet.amount) *
              (parseFloat(
                bet.odds || bet.uRate || 0
              ) - 1)),
          0
        );

        return { ...item, profitLoss };
      } else {
        return {
          ...item,
          profitLoss: undefined,
        };
      }
    } else {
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
      } else {
        return {
          ...item,
          profitLoss: undefined,
        };
      }
    }
  };

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null)
      return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };


  /* =========================================================
     PLAYER MAIN ROW
  ========================================================= */

  const renderPlayerRow = (name) => {
    const item = getItem(name);

    if (!item) return null;

    const isSuspended =
      item?.gstatus === "SUSPENDED";

    return (
      <div className="patti2-player-row">

        {/* PLAYER NAME */}
        <div className="patti2-player-name">
          <span>{item.nat}</span>

          {item?.profitLoss !== undefined && (
            <span
              className={`patti2-profit-loss ${item.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                }`}
            >
              {formatProfitLoss(
                item.profitLoss
              )}
            </span>
          )}
        </div>


        {/* BACK */}
        <div
          className={`patti2-back-box ${isSuspended
              ? "patti2-locked"
              : ""
            }`}
          onClick={() =>
            onSelect(
              {
                ...item,
                otype: "back",
              },
              data
            )
          }
        >
          {isSuspended && (
            <BetLock
              content={
                <div className="lock-img" />
              }
            />
          )}

          {!isSuspended && (
            <span>{item?.b}</span>
          )}
        </div>


        {/* LAY */}
        <div
          className={`patti2-lay-box ${isSuspended
              ? "patti2-locked"
              : ""
            }`}
          onClick={() =>
            onSelect(
              {
                ...item,
                otype: "lay",
              },
              data
            )
          }
        >
          {isSuspended && (
            <BetLock
              content={
                <div className="lock-img" />
              }
            />
          )}

          {!isSuspended && (
            <span>{item?.l}</span>
          )}
        </div>

      </div>
    );
  };


  /* =========================================================
     MINI BACCARAT ROW
  ========================================================= */

  const renderMiniRow = (name) => {
    const item = getItem(name);

    if (!item) return null;

    const isSuspended =
      item?.gstatus === "SUSPENDED";

    return (
      <div className="patti2-mini-row">

        {/* NAME */}
        <div className="patti2-mini-name">
          <span>{item.nat}</span>

          {item?.profitLoss !== undefined && (
            <span
              className={`patti2-profit-loss ${item.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                }`}
            >
              {formatProfitLoss(
                item.profitLoss
              )}
            </span>
          )}
        </div>


        {/* FULL WIDTH BACK BOX */}
        <div
          className={`patti2-mini-box ${isSuspended
              ? "patti2-locked"
              : ""
            }`}
          onClick={() =>
            onSelect(
              {
                ...item,
                otype: "back",
              },
              data
            )
          }
        >
          {isSuspended && (
            <BetLock
              content={
                <div className="lock-img" />
              }
            />
          )}

          {!isSuspended && (
            <span>{item?.b}</span>
          )}
        </div>

      </div>
    );
  };


  /* =========================================================
     TOTAL ROW
  ========================================================= */

  const renderTotalRow = (name) => {
    const item = getItem(name);

    if (!item) return null;

    const isSuspended =
      item?.gstatus === "SUSPENDED";

    return (
      <div className="patti2-total-row">

        {/* NAME */}
        <div className="patti2-total-name">
          <span>{item.nat}</span>

          {item?.profitLoss !== undefined && (
            <span
              className={`patti2-profit-loss ${item.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                }`}
            >
              {formatProfitLoss(
                item.profitLoss
              )}
            </span>
          )}
        </div>


        {/* LAY */}
        <div
          className={`patti2-total-box patti2-lay-box ${isSuspended
              ? "patti2-locked"
              : ""
            }`}
          onClick={() =>
            onSelect(
              {
                ...item,
                otype: "lay",
              },
              data
            )
          }
        >
          {isSuspended && (
            <BetLock
              content={
                <div className="lock-img" />
              }
            />
          )}

          {!isSuspended && (
            <>
              <span className="patti2-total-small">
                {item?.l}
              </span>

              <span className="patti2-total-bhav">
                {item?.lbhav}
              </span>
            </>
          )}
        </div>


        {/* BACK */}
        <div
          className={`patti2-total-box patti2-total-back-box patti2-back-box ${isSuspended
              ? "patti2-locked"
              : ""
            }`}
          onClick={() =>
            onSelect(
              {
                ...item,
                otype: "back",
              },
              data
            )
          }
        >
          {isSuspended && (
            <BetLock
              content={
                <div className="lock-img" />
              }
            />
          )}

          {!isSuspended && (
            <>
              <span className="patti2-total-small">
                {item?.b}
              </span>

              <span className="patti2-total-bhav">
                {item?.bbhav}
              </span>
            </>
          )}
        </div>

      </div>
    );
  };


  const colorItem = getItem("Color Plus");


  return (
    <div
      className="bg-table"
      style={{ marginTop: "5px" }}
    >



      <div className="patti2-main-box">


        <div className="patti2-side">

          {renderPlayerRow("Player A")}

          {renderMiniRow("Mini Baccarat A")}

          {renderTotalRow("Total A")}

        </div>


        {/* MIDDLE DIVIDER */}
        <div className="patti2-middle-divider"></div>


        {/* PLAYER B */}
        <div className="patti2-side">

          {renderPlayerRow("Player B")}

          {renderMiniRow("Mini Baccarat B")}

          {renderTotalRow("Total B")}

        </div>

      </div>

      {/* MOBILE LAYOUT */}
      <div className="patti2-mobile-layout">

        {/* Player A */}
        {renderPlayerRow("Player A")}

        {/* Player B */}
        {renderPlayerRow("Player B")}

        {/* Mini Baccarat A */}
        {renderMiniRow("Mini Baccarat A")}

        {/* Mini Baccarat B */}
        {renderMiniRow("Mini Baccarat B")}

        {/* Total A */}
        {renderTotalRow("Total A")}

        {/* Total B */}
        {renderTotalRow("Total B")}

      </div>


      {/* =====================================================
          COLOR PLUS
      ===================================================== */}

      <div
        className={`patti2-color-plus ${colorItem?.gstatus === "SUSPENDED"
            ? "patti2-locked"
            : ""
          }`}
        onClick={() =>
          onSelect(
            {
              ...colorItem,
              otype: "back",
            },
            data
          )
        }
      >

        {colorItem?.gstatus === "SUSPENDED" && (
          <BetLock
            content={
              <div className="lock-img" />
            }
          />
        )}

        <span>{colorItem?.nat}</span>

        {colorItem?.profitLoss !== undefined && (
          <span
            className={`market-book ${colorItem.profitLoss >= 0
                ? "text-success"
                : "text-danger"
              }`}
          >
            {formatProfitLoss(
              colorItem.profitLoss
            )}
          </span>
        )}

      </div>

    </div>
  );
};

export default Patti2;