
import React from "react";
import "./Teen41.css";
import BetLock from "./BetLock";
import {
  calculateExposure,
  formatProfitLoss,
} from "./casinoExposure";

const Teen41 = ({ data, onSelect, bookBet }) => {
  if (!data || !data.sub) return null;

  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  // Get profit/loss from API or calculate from placed bets
  const getExposure = (bet) => {
    if (!bet) return undefined;

    const spot = spotsData?.sdata?.find(
      (item) => String(item?.sid) === String(bet?.sid)
    );

    if (
      spot?.amount !== undefined &&
      spot?.amount !== null &&
      spot?.amount !== ""
    ) {
      return Number(spot.amount);
    }

    const exposure = calculateExposure(
      bet,
      data?.sub,
      bookBet?.bets
    );

    if (
      exposure === undefined ||
      exposure === null ||
      exposure === "" ||
      !Number.isFinite(Number(exposure))
    ) {
      return undefined;
    }

    return Number(exposure);
  };

  // Reusable profit/loss display
  const renderBook = (exposure, className = "casino-nation-book market-book") => {
    if (
      exposure === undefined ||
      exposure === null ||
      exposure === "" ||
      !Number.isFinite(Number(exposure))
    ) {
      return null;
    }

    const value = Number(exposure);

    return (
      <span
        className={`${className} ${
          value >= 0 ? "text-success" : "text-danger"
        }`}
      >
        {formatProfitLoss(value)}
      </span>
    );
  };

  const getOddsCell = (item, type) => {
    const value = type === "back" ? item?.b : item?.l;
    const isSuspended = item?.gstatus === "SUSPENDED";

    return (
      <div
        className={`teen41-odd-cell ${
          type === "back" ? "poison-back-cell" : "poison-lay-cell"
        } ${isSuspended ? "teen41-locked" : ""}`}
        onClick={() =>
          !isSuspended &&
          onSelect({ ...item, otype: type }, data)
        }
      >
        {isSuspended ? (
          <BetLock content={<div className="lock-img" />} />
        ) : (
          value ?? "-"
        )}
      </div>
    );
  };

  const matchBets = data.sub.filter(
    (item) => item?.etype?.toLowerCase() === "match"
  );

  const fancyBets = data.sub.filter(
    (item) => item?.etype?.toLowerCase() === "fancy"
  );

  // Get Fancy bets related to each player
  const getFancyForPlayer = (playerNat) => {
    const keyword = playerNat?.split(" ")[1];

    if (!keyword) return null;

    const relatedFancy = fancyBets.filter((item) =>
      String(item?.nat ?? "").includes(`Player ${keyword}`)
    );

    if (!relatedFancy.length) return null;

    return (
      <div className="teen41-under-over-row">
        {relatedFancy.map((item) => {
          const exposure = getExposure(item);
          const isSuspended = item?.gstatus === "SUSPENDED";

          return (
            <div className="teen41-fancy-box" key={item.sid}>
              <div className="teen41-fancy-name">
                <div className="teen41-name-content">
                  <span>{item.nat}</span>
                  {renderBook(exposure)}
                </div>
              </div>

              <div
                className={`teen41-fancy-back poison-back-cell ${
                  isSuspended ? "teen41-locked" : ""
                }`}
                onClick={() =>
                  !isSuspended &&
                  onSelect({ ...item, otype: "back" }, data)
                }
              >
                {isSuspended ? (
                  <BetLock content={<div className="lock-img" />} />
                ) : (
                  item?.b ?? "-"
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // Reusable desktop player section
  const renderDesktopPlayer = (player) => {
    const exposure = getExposure(player);

    return (
      <>
        <div className="teen41-header">
          <div className="teen41-header-name">
            {player.nat}
          </div>

          <div className="teen41-header-back">Back</div>
          <div className="teen41-header-lay">Lay</div>
        </div>

        <div className="teen41-main-row">
          <div className="teen41-name-cell">
            <div className="teen41-name-content">
              <span>Main</span>
              {renderBook(exposure)}
            </div>
          </div>

          {getOddsCell(player, "back")}
          {getOddsCell(player, "lay")}
        </div>

        {getFancyForPlayer(player.nat)}
      </>
    );
  };

  // Reusable mobile player row
  const renderMobilePlayer = (player) => {
    const exposure = getExposure(player);

    return (
      <div className="teen41-mobile-match-row" key={player.sid}>
        <div className="teen41-mobile-player-name">
          <span className="teen41-player-name">
            {player.nat}
          </span>

          {renderBook(exposure, "teen41-player-profit")}
        </div>

        {getOddsCell(player, "back")}
        {getOddsCell(player, "lay")}
      </div>
    );
  };

  return (
    <>
      {/* Desktop view */}
      <div
        className="teen41-casino-table-box"
        style={{ marginTop: "5px" }}
      >
        <div className="teen41-casino-table-child-box">
          {matchBets[0] && renderDesktopPlayer(matchBets[0])}
        </div>

        <div className="teen41-middle-divider" />

        <div className="teen41-casino-table-child-box">
          {matchBets[1] && renderDesktopPlayer(matchBets[1])}
        </div>
      </div>

      {/* Mobile view */}
      <div
        className="teen41-mobile-view"
        style={{ marginTop: "5px" }}
      >
        <div className="teen41-mobile-table">
          <div className="teen41-mobile-header">
            <div className="teen41-mobile-header-name">
              MAIN
            </div>

            <div className="teen41-mobile-header-back">
              BACK
            </div>

            <div className="teen41-mobile-header-lay">
              LAY
            </div>
          </div>

          {/* Player rows */}
          {matchBets.map((player) => renderMobilePlayer(player))}

          {/* Mobile Fancy */}
          <div className="teen41-mobile-fancy-wrapper">
            {fancyBets.length > 0 && (
              <div className="teen41-mobile-fancy-title">
                Player B
              </div>
            )}

            {fancyBets.map((item) => {
              const exposure = getExposure(item);
              const isSuspended = item?.gstatus === "SUSPENDED";

              return (
                <div
                  className="teen41-mobile-fancy-row"
                  key={item.sid}
                >
                  <div className="teen41-mobile-fancy-name">
                    <span>{item.nat}</span>
                    {renderBook(exposure)}
                  </div>

                  <div
                    className={`teen41-mobile-fancy-odds poison-back-cell ${
                      isSuspended ? "teen41-locked" : ""
                    }`}
                    onClick={() =>
                      !isSuspended &&
                      onSelect({ ...item, otype: "back" }, data)
                    }
                  >
                    {isSuspended ? (
                      <BetLock
                        content={<div className="lock-img" />}
                      />
                    ) : (
                      item?.b ?? "-"
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Teen41;
