
import React from "react";
import BetLock from "./BetLock";
import "./TeenMuf.css";
import {
  calculateExposure,
  formatProfitLoss,
} from "./casinoExposure";

const TeenMuf = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  const getExposure = (item) => {
    if (!item) return undefined;

    // 1. Find the existing exposure from spotsData
    const spot = spotsData?.sdata?.find((s) => {
      const sameSid =
        String(s?.sid) === String(item?.sid);

      const sameSubId =
        item?.subId != null &&
        s?.subId != null &&
        String(s.subId) === String(item.subId);

      return sameSid || sameSubId;
    });

    if (
      spot?.amount !== undefined &&
      spot?.amount !== null
    ) {
      return spot.amount;
    }

    // 2. Calculate exposure directly from bets
    const exposure = calculateExposure(
      item,
      data?.sub || [],
      bookBet?.bets || []
    );

    return exposure;
  };

  const playerAItems = data?.sub?.filter((item) =>
    ["Player A", "Top 9 A", "M Baccarat A"].includes(item.nat)
  );

  const playerBItems = data?.sub?.filter((item) =>
    ["Player B", "Top 9 B", "M Baccarat B"].includes(item.nat)
  );

  const renderPlayerTable = (title, items) => (
    <div className="teenMuf-player-box">
      <div
        className={`teenMuf-player-title ${
          title === "Player A"
            ? "teenMuf-player-a"
            : "teenMuf-player-b"
        }`}
      >
        <b>{title}</b>
      </div>

      <div className="teenMuf-bet-section">
        {items?.map((item) => {
          const isTop9 = item?.nat?.includes("Top 9");

          const label =
            item.nat === title
              ? "Winner"
              : isTop9
              ? "Top 9"
              : item.nat;

          const value = isTop9
            ? item?.nat?.replace("Top 9", "")
            : item?.b;

          const exp = getExposure(item);

          const isSuspended =
            String(item?.gstatus).toUpperCase() === "SUSPENDED";

          return (
            <div
              className="teenMuf-bet-column"
              key={item.sid}
            >
              <div className="teenMuf-bet-label">
                {label}
              </div>

              <div
                className={`teenMuf-bet-box ${
                  isSuspended ? "teenMuf-locked" : ""
                }`}
                onClick={() =>
                  onSelect({
                    ...item,
                    otype: "back",
                  })
                }
              >
                {isSuspended && (
                  <BetLock
                    content={<div className="lock-img" />}
                  />
                )}

                <div className="teenMuf-value-container">
                  <span className="teenMuf-odd-value">
                    {!isSuspended && value}
                  </span>

                  {exp !== undefined &&
                    exp !== null &&
                    Number.isFinite(Number(exp)) && (
                      <div className="teenMuf-profit-loss">
                        <span
                          className={`market-book ${
                            Number(exp) >= 0
                              ? "text-success"
                              : "text-danger"
                          }`}
                        >
                          {formatProfitLoss(exp)}
                        </span>
                      </div>
                    )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      className="teenMuf bg-table"
      style={{ marginTop: "5px" }}
    >
      <div className="teenMuf-main-box">
        {renderPlayerTable("Player A", playerAItems)}

        <div className="teenMuf-middle-divider" />

        {renderPlayerTable("Player B", playerBItems)}
      </div>
    </div>
  );
};

export default TeenMuf;
