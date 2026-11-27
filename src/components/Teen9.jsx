
import React from "react";
import "./Teen9.css";
import BetLock from "./BetLock";
import { calculateExposure, formatProfitLoss } from "./casinoExposure";


const categories = [
  "Winner",
  "Pair",
  "Flush",
  "Straight",
  "Trio",
  "Straight Flush",
];

const labels = ["Tiger", "Lion", "Dragon"];

const Teen9 = ({ data, onSelect, bookBet }) => {
  const sub = data?.sub || [];

  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  // Get the odds for a particular player and category
  const getOdd = (label, cat) =>
    sub.find(
      (item) => item?.nat === `${label} ${cat}`
    );

  // Use the same exposure logic as the working component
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
      sub,
      bookBet?.bets
    );
  };

  const renderBetBox = (label, cat) => {
    const odd = getOdd(label, cat);

    const isSuspended =
      String(odd?.gstatus || "").toUpperCase() === "SUSPENDED";

    const exposure = getExposure(odd);

    return (
      <div
        key={`${label}-${cat}`}
        className={`teen9-bet-box ${isSuspended ? "teen9-locked" : ""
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

        <div className="teen9-bet-content">
          <span className="teen9-odd">
            {odd?.b ?? 0}
          </span>

          {exposure !== undefined && exposure !== null && (
            <span
              className={`teen9-profit ${Number(exposure) >= 0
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

  return (
    <div
      className="teen9-wrapper"
      style={{ marginTop: "5px" }}
    >
      {/* DESKTOP VIEW */}
      <div className="teen9-desktop-view">
        <div className="teen9-header-row">
          <div className="teen9-corner-cell"></div>

          {categories.map((cat) => (
            <div
              key={cat}
              className="teen9-category-header"
            >
              {cat}
            </div>
          ))}
        </div>

        {labels.map((label) => (
          <div
            className="teen9-player-row"
            key={label}
          >
            <div className="teen9-player-name">
              {label}
            </div>

            {categories.map((cat) => (
              <React.Fragment key={`${label}-${cat}`}>
                {renderBetBox(label, cat)}
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>

      {/* MOBILE VIEW */}
      <div className="teen9-mobile-view">
        <div className="teen9-mobile-header-row">
          <div className="teen9-mobile-corner"></div>

          {labels.map((label) => (
            <div
              key={label}
              className="teen9-mobile-player-header"
            >
              {label}
            </div>
          ))}
        </div>

        {categories.map((cat) => (
          <div
            className="teen9-mobile-category-row"
            key={cat}
          >
            <div className="teen9-mobile-category">
              {cat}
            </div>

            {labels.map((label) =>
              renderBetBox(label, cat)
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teen9;