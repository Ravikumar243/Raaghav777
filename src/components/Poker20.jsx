
import React from "react";
import "./Poker20.css";
import BetLock from "./BetLock";
import {
  calculateExposure,
  formatProfitLoss,
} from "./casinoExposure";

const Poker20 = ({ onSelect, data, bookBet }) => {
  const filtered =
    data?.sub?.filter(
      (item) => item.subtype === "poker20"
    ) || [];

  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  const getExposure = (item) => {
    if (!item) return undefined;

    const spot = spotsData?.sdata?.find(
      (d) => String(d?.sid) === String(item?.sid)
    );

    return spot?.amount !== undefined &&
      spot?.amount !== null
      ? spot.amount
      : calculateExposure(
          item,
          data?.sub,
          bookBet?.bets
        );
  };

  // Player A = odd sr
  const leftItems = filtered
    .filter((item) => Number(item.sr) % 2 === 1)
    .sort((a, b) => Number(a.sr) - Number(b.sr));

  // Player B = even sr
  const rightItems = filtered
    .filter((item) => Number(item.sr) % 2 === 0)
    .sort((a, b) => Number(a.sr) - Number(b.sr));

  const chunk = (arr) => [
    arr.slice(0, 3),
    arr.slice(3, 6),
    arr.slice(6, 9),
  ];

  const leftChunks = chunk(leftItems);
  const rightChunks = chunk(rightItems);

  const isSuspended = (item) =>
    item?.gstatus === "SUSPENDED";

  // Shared bet amount display for desktop and mobile overlays
  const renderSuspendedAmount = (amount) => {
    if (
      amount === undefined ||
      amount === null ||
      amount === ""
    ) {
      return null;
    }

    return (
      <span
        className={`poker20-suspended-book ${
          Number(amount) >= 0
            ? "text-success"
            : "text-danger"
        }`}
      >
        {formatProfitLoss(amount)}
      </span>
    );
  };

  // Desktop layout
  const renderColumn = (chunkedItems, player) =>
    chunkedItems.map((row, rowIndex) => (
      <div className="poker20-row" key={rowIndex}>
        {row.map((item) => {
          const bookAmount = getExposure(item);
          const suspended = isSuspended(item);

          return (
            <div
              className="poker20-item"
              key={item.sid}
            >
              <div className="poker20-nation">
                <b>{item.nat}</b>
              </div>

              <div
                className={`poker20-bet-box ${
                  suspended ? "poker20-suspended" : ""
                }`}
                onClick={() => {
                  if (!suspended) {
                    onSelect(
                      {
                        ...item,
                        nat: `${item.nat} ${player}`,
                        otype: "back",
                      },
                      data
                    );
                  }
                }}
              >
                {/* Suspended overlay: lock + amount */}
                {suspended && (
                  <div className="poker20-suspended-overlay">
                    <div className="poker20-lock-content">
                      <BetLock
                        content={<div className="lock-img" />}
                      />

                      {renderSuspendedAmount(bookAmount)}
                    </div>
                  </div>
                )}

                {/* Normal odds and book display */}
                <div className="poker20-detail">
                  <span className="poker20-odds">
                    {item.b}
                  </span>

                  {bookAmount !== undefined &&
                    bookAmount !== null &&
                    bookAmount !== "" && (
                      <span
                        className={`poker20-book ${
                          Number(bookAmount) >= 0
                            ? "text-success"
                            : "text-danger"
                        }`}
                      >
                        {formatProfitLoss(bookAmount)}
                      </span>
                    )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    ));

  return (
    <>
      {/* =========================
          DESKTOP LAYOUT
      ========================= */}
      <div className="poker20-wrapper">
        <div className="poker20-side poker20-player-a">
          <div className="mobile-nation-name poker20-mobile-player">
            Player A
          </div>

          {renderColumn(leftChunks, "A")}
        </div>

        <div className="poker20-middle-border" />

        <div className="poker20-side poker20-player-b">
          <div className="mobile-nation-name poker20-mobile-player">
            Player B
          </div>

          {renderColumn(rightChunks, "B")}
        </div>
      </div>

      {/* =========================
          MOBILE LAYOUT
      ========================= */}
      <div className="poker20-mobile-wrapper">
        <div className="poker20-mobile-header">
          <div className="poker20-mobile-header-empty" />

          <div className="poker20-mobile-header-player player-a">
            PLAYER A
          </div>

          <div className="poker20-mobile-header-player player-b">
            PLAYER B
          </div>
        </div>

        <div className="poker20-mobile-rows">
          {Array.from({
            length: Math.max(
              leftItems.length,
              rightItems.length
            ),
          }).map((_, index) => {
            const leftItem = leftItems[index];
            const rightItem = rightItems[index];

            const leftBookAmount =
              getExposure(leftItem);
            const rightBookAmount =
              getExposure(rightItem);

            const leftSuspended =
              isSuspended(leftItem);
            const rightSuspended =
              isSuspended(rightItem);

            return (
              <div
                className="poker20-mobile-row"
                key={index}
              >
                {/* Bet name */}
                <div className="poker20-mobile-nation">
                  <b>
                    {leftItem?.nat ||
                      rightItem?.nat ||
                      ""}
                  </b>
                </div>

                {/* =========================
                    PLAYER A BOX
                ========================= */}
                <div
                  className={`poker20-mobile-bet-box ${
                    leftSuspended
                      ? "poker20-mobile-suspended"
                      : ""
                  }`}
                  onClick={() => {
                    if (!leftSuspended && leftItem) {
                      onSelect(
                        {
                          ...leftItem,
                          nat: `${leftItem.nat} A`,
                          otype: "back",
                        },
                        data
                      );
                    }
                  }}
                >
                  {/* Suspended overlay: lock + amount */}
                  {leftSuspended && (
                    <div className="poker20-mobile-suspended-overlay">
                      <div className="poker20-mobile-lock-content">
                        <BetLock
                          content={
                            <div className="lock-img" />
                          }
                        />

                        {renderSuspendedAmount(
                          leftBookAmount
                        )}
                      </div>
                    </div>
                  )}

                  {/* Normal odds and book display */}
                  {leftItem && (
                    <div className="poker20-mobile-detail">
                      <span className="poker20-mobile-odds">
                        {leftItem.b}
                      </span>

                      {leftBookAmount !== undefined &&
                        leftBookAmount !== null &&
                        leftBookAmount !== "" && (
                          <span
                            className={`poker20-mobile-book ${
                              Number(leftBookAmount) >= 0
                                ? "text-success"
                                : "text-danger"
                            }`}
                          >
                            {formatProfitLoss(
                              leftBookAmount
                            )}
                          </span>
                        )}
                    </div>
                  )}
                </div>

                {/* =========================
                    PLAYER B BOX
                ========================= */}
                <div
                  className={`poker20-mobile-bet-box ${
                    rightSuspended
                      ? "poker20-mobile-suspended"
                      : ""
                  }`}
                  onClick={() => {
                    if (!rightSuspended && rightItem) {
                      onSelect(
                        {
                          ...rightItem,
                          nat: `${rightItem.nat} B`,
                          otype: "back",
                        },
                        data
                      );
                    }
                  }}
                >
                  {/* Suspended overlay: lock + amount */}
                  {rightSuspended && (
                    <div className="poker20-mobile-suspended-overlay">
                      <div className="poker20-mobile-lock-content">
                        <BetLock
                          content={
                            <div className="lock-img" />
                          }
                        />

                        {renderSuspendedAmount(
                          rightBookAmount
                        )}
                      </div>
                    </div>
                  )}

                  {/* Normal odds and book display */}
                  {rightItem && (
                    <div className="poker20-mobile-detail">
                      <span className="poker20-mobile-odds">
                        {rightItem.b}
                      </span>

                      {rightBookAmount !== undefined &&
                        rightBookAmount !== null &&
                        rightBookAmount !== "" && (
                          <span
                            className={`poker20-mobile-book ${
                              Number(rightBookAmount) >= 0
                                ? "text-success"
                                : "text-danger"
                            }`}
                          >
                            {formatProfitLoss(
                              rightBookAmount
                            )}
                          </span>
                        )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Poker20;
