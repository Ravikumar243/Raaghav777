import React from "react";
import "./Teen33A.css";
import BetLock from "./BetLock";
import { calculateExposure, formatProfitLoss } from "./casinoExposure";

const Teen33 = ({ data, onSelect, bookBet }) => {
  if (!data || !data?.sub) return null;

  const matchBets = data.sub.filter(
    (item) => item.etype?.toLowerCase() === "match"
  );

  // Keep the same 4 players structure you already have
  const playerBets = [0, 1, 2, 3].map((index) => {
    return (
      matchBets[index] || {
        nat: `Player ${index + 8}`,
        sid: `default-${index + 8}`,
        b: 0,
        l: 0,
        gstatus: "",
      }
    );
  });

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  // ✅ Same robust logic as the second code
  const getExposure = (player) => {
    if (!player) return undefined;

    const spot = spotsData?.sdata?.find(
      (d) => String(d?.sid) === String(player?.sid)
    );

    return spot?.amount !== undefined
      ? spot.amount
      : calculateExposure(player, data?.sub, bookBet?.bets);
  };

  const getOddsCell = (player, type) => {
    const isSuspended = player?.gstatus === "SUSPENDED";
    const value = type === "back" ? player?.b : player?.l;

    return (
      <div
        className={`teen33-odd-cell ${type === "back" ? "teen33-back-cell" : "teen33-lay-cell"
          } ${isSuspended ? "teen33-locked" : ""}`}
        onClick={() =>
          !isSuspended &&
          onSelect(
            {
              ...player,
              otype: type,
            },
            data
          )
        }
      >
        {isSuspended ? (
          <BetLock content={<div className="lock-img" />} />
        ) : (
          value ?? 0
        )}
      </div>
    );
  };

  return (
    <div className="" style={{ marginTop: "5px" }}>
      {/* ===================== DESKTOP ===================== */}
      <div className="teen33-table-box">
        {/* LEFT SIDE - PLAYER 8 / PLAYER 9 */}
        <div className="teen33-player-column">
          {playerBets.slice(0, 2).map((player, index) => {
            const exp = getExposure(player);

            return (
              <div
                className="teen33-simple-player"
                key={`left-${data?.gtype}-${player?.sid}`}
              >
                <div
                  className={`teen33-simple-player-name ${index === 0 ? "teen33-player-a" : "teen33-player-b"
                    }`}
                >
                  {player?.nat}

                  {exp !== undefined && (
                    <span
                      className={`casino-nation-book market-book ${exp >= 0 ? "text-success" : "text-danger"
                        }`}
                    >
                      {formatProfitLoss(exp)}
                    </span>
                  )}
                </div>

                {getOddsCell(player, "back")}
                {getOddsCell(player, "lay")}
              </div>
            );
          })}
        </div>

        <div className="teen33-middle-divider" />

        {/* RIGHT SIDE - PLAYER 10 / PLAYER 11 */}
        <div className="teen33-player-column">
          {playerBets.slice(2, 4).map((player, index) => {
            const exp = getExposure(player);

            return (
              <div
                className="teen33-simple-player"
                key={`right-${data?.gtype}-${player?.sid}`}
              >
                <div
                  className={`teen33-simple-player-name ${index === 0 ? "teen33-player-a" : "teen33-player-b"
                    }`}
                >
                  {player?.nat}

                  {exp !== undefined && (
                    <span
                      className={`casino-nation-book market-book ${exp >= 0 ? "text-success" : "text-danger"
                        }`}
                    >
                      {formatProfitLoss(exp)}
                    </span>
                  )}
                </div>

                {getOddsCell(player, "back")}
                {getOddsCell(player, "lay")}
              </div>
            );
          })}
        </div>
      </div>

      {/* ===================== MOBILE ===================== */}
      <div className="teen33-mobile-box">
        <div className="teen33-mobile-header">
          <div className="teen33-mobile-header-main">Main</div>
          <div className="teen33-mobile-header-back">Back</div>
          <div className="teen33-mobile-header-lay">Lay</div>
        </div>

        {matchBets.slice(0, 2).map((player, index) => {
          const exp = getExposure(player);

          return (
            <div
              className="teen33-mobile-player-row"
              key={`mobile-${data?.gtype}-${player?.sid}`}
            >
              <div
                className={`teen33-mobile-player-name ${index === 0 ? "teen33-player-a" : "teen33-player-b"
                  }`}
              >
                {player?.nat}

                {exp !== undefined && (
                  <span
                    className={`casino-nation-book market-book ${exp >= 0 ? "text-success" : "text-danger"
                      }`}
                  >
                    {formatProfitLoss(exp)}
                  </span>
                )}
              </div>

              {/* BACK */}
              <div
                className={`teen33-mobile-odd-cell teen33-mobile-back ${player?.gstatus === "SUSPENDED" ? "teen33-locked" : ""
                  }`}
                onClick={() =>
                  player?.gstatus !== "SUSPENDED" &&
                  onSelect({ ...player, otype: "back" }, data)
                }
              >
                {player?.gstatus === "SUSPENDED" ? (
                  <BetLock content={<div className="lock-img" />} />
                ) : (
                  player?.b ?? 0
                )}
              </div>

              {/* LAY */}
              <div
                className={`teen33-mobile-odd-cell teen33-mobile-lay ${player?.gstatus === "SUSPENDED" ? "teen33-locked" : ""
                  }`}
                onClick={() =>
                  player?.gstatus !== "SUSPENDED" &&
                  onSelect({ ...player, otype: "lay" }, data)
                }
              >
                {player?.gstatus === "SUSPENDED" ? (
                  <BetLock content={<div className="lock-img" />} />
                ) : (
                  player?.l ?? 0
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Teen33;