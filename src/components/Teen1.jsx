import React from "react";
import "./Teen1.css";
import BetLock from "./BetLock";
import { calculateExposure } from "./casinoExposure";

const Teen1 = ({ data, onSelect, bookBet }) => {
  if (!data?.sub) return null;

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const getBet = (name) => {
    return data.sub.find(
      (item) =>
        String(item?.nat || "").trim().toLowerCase() ===
        String(name).trim().toLowerCase()
    );
  };

  const player = getBet("Player");
  const dealer = getBet("Dealer");

  const upDownPlayerUp = getBet("7 Up Player");
  const upDownPlayerDown = getBet("7 Down Player");
  const upDownDealerUp = getBet("7 Up Dealer");
  const upDownDealerDown = getBet("7 Down Dealer");

  const getBookAmount = (item) => {
    if (!item) return 0;

    const spot = spotsData?.sdata?.find(
      (s) => String(s?.sid) === String(item?.sid)
    );

    if (spot?.amount !== undefined && spot?.amount !== null) {
      return Number(spot.amount) || 0;
    }

    return Number(calculateExposure(item, data?.sub, bookBet?.bets) ?? 0);
  };

  const isPlayerUpBet = Math.abs(getBookAmount(upDownPlayerUp)) > 0;
  const isPlayerDownBet = Math.abs(getBookAmount(upDownPlayerDown)) > 0;
  const isDealerUpBet = Math.abs(getBookAmount(upDownDealerUp)) > 0;
  const isDealerDownBet = Math.abs(getBookAmount(upDownDealerDown)) > 0;

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";
    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  /* =========================================================
     PLAYER / DEALER TOP ROW
  ========================================================= */
  const renderTable = (title, back, lay, status, item, profitLoss) => {
    const isSuspended =
      String(status || "").trim().toUpperCase() === "SUSPENDED";

    return (
      <div className="teen1-market-row">
        <div className="teen1-market-name">
          <span>{title}</span>

          {profitLoss !== undefined && profitLoss !== null && profitLoss !== 0 && (
            <span
              className={`teen1-market-book ${Number(profitLoss) >= 0 ? "text-success" : "text-danger"
                }`}
            >
              {formatProfitLoss(profitLoss)}
            </span>
          )}
        </div>

        {/* BACK */}
        <div
          className={`teen1-market-box teen1-back-box ${isSuspended ? "teen1-locked" : ""
            }`}
          onClick={() => {
            if (isSuspended || !item) return;
            onSelect({ ...item, otype: "back" });
          }}
        >
          {isSuspended ? <div className="lock-img" /> : <span>{back ?? "-"}</span>}
        </div>

        {/* LAY */}
        <div
          className={`teen1-market-box teen1-lay-box ${isSuspended ? "teen1-locked" : ""
            }`}
          onClick={() => {
            if (isSuspended || !item) return;
            onSelect({ ...item, otype: "lay" });
          }}
        >
          {isSuspended ? <div className="lock-img" /> : <span>{lay ?? "-"}</span>}
        </div>
      </div>
    );
  };

  const renderUpDownBox = (up, down, isUpDisabled, isDownDisabled) => {
    const isUpSuspended =
      String(up?.gstatus || "").trim().toUpperCase() === "SUSPENDED";
    const isDownSuspended =
      String(down?.gstatus || "").trim().toUpperCase() === "SUSPENDED";

    // Only real suspension shows lock + locked visual
    const downLocked = isDownSuspended;
    const upLocked = isUpSuspended;

    // Opposite bet only blocks clicking (no lock icon)
    const downClickDisabled = isDownDisabled || isDownSuspended;
    const upClickDisabled = isUpDisabled || isUpSuspended;

    const downBook = getBookAmount(down);
    const upBook = getBookAmount(up);

    return (
      <div className="teen1-seven-box">
        {/* ========== DOWN ========== */}
        <div
          className={`teen1-seven-side teen1-down ${downLocked ? "teen1-seven-locked" : ""
            } ${downClickDisabled ? "cursor-not-allowed" : ""}`}
          onClick={() => {
            if (downClickDisabled || !down) return;
            onSelect({ ...down, otype: "back" });
          }}
        >
          {/* Lock only when really suspended */}
          {downLocked && <div className="lock-img" />}
          {downBook !== 0 && (
            <span
              className={`teen1-market-book ${downBook >= 0 ? "text-success" : "text-danger"
                }`}
            >
              {formatProfitLoss(downBook)}
            </span>
          )}

          <div className="teen1-seven-content">
            <div className="teen1-seven-odds">{down?.b ?? 0}</div>



            <div className="teen1-seven-label">DOWN</div>
          </div>
        </div>

        {/* ========== CENTER 7 ========== */}
        <div className="teen1-seven-center">
          <img
            src="/v91/static/front/img/trape-seven.png"
            alt="7"
          />
        </div>

        {/* ========== UP ========== */}
        <div
          className={`teen1-seven-side teen1-up ${upLocked ? "teen1-seven-locked" : ""
            } ${upClickDisabled ? "cursor-not-allowed" : ""}`}
          onClick={() => {
            if (upClickDisabled || !up) return;
            onSelect({ ...up, otype: "back" });
          }}
        >

          <div className="teen1-seven-content">

            <div className="teen1-seven-odds">{up?.b ?? 0}</div>


            <div className="teen1-seven-label">UP</div>
          </div>

          {upBook !== 0 && (
            <span
              className={`teen1-market-book ${upBook >= 0 ? "text-success" : "text-danger"
                }`}
            >
              {formatProfitLoss(upBook)}
            </span>
          )}

          {/* Lock only when really suspended */}
          {upLocked && <div className="lock-img" />}
        </div>
      </div>
    );
  };

  const renderMobileSide = (title, up, down, isUpDisabled, isDownDisabled) => {
    const isUpSuspended =
      String(up?.gstatus || "").trim().toUpperCase() === "SUSPENDED";
    const isDownSuspended =
      String(down?.gstatus || "").trim().toUpperCase() === "SUSPENDED";

    // Real suspension only
    const upLocked = isUpSuspended;
    const downLocked = isDownSuspended;

    // Opposite bet only blocks click
    const upClickDisabled = isUpDisabled || isUpSuspended;
    const downClickDisabled = isDownDisabled || isDownSuspended;

    const upBook = getBookAmount(up);
    const downBook = getBookAmount(down);

    return (
      <div className={`teen1-mobile-side teen1-mobile-side-${title.toLowerCase()}`}>
        <div className="teen1-mobile-side-title">{title}</div>

        {/* UP */}
        <div
          className={`teen1-mobile-seven-item ${upLocked ? "teen1-seven-locked" : ""
            } ${upClickDisabled ? "cursor-not-allowed" : ""}`}
          onClick={() => {
            if (upClickDisabled || !up) return;
            onSelect({ ...up, otype: "back" });
          }}
        >
          <div className="bet-profit-loss">
            {upBook !== 0 && (
              <span
                className={`teen1-market-book ${upBook > 0 ? "text-success" : "text-danger"
                  }`}
              >
                {formatProfitLoss(upBook)}
              </span>
            )}
          </div>
          <div className="teen1-mobile-seven-content">
            <span className="teen1-mobile-seven-odds">{up?.b ?? 0}</span>
            <span className="teen1-mobile-seven-label">UP</span>
          </div>

          {upLocked && <div className="lock-img" />}
        </div>

        {/* DOWN */}
        <div
          className={`teen1-mobile-seven-item ${downLocked ? "teen1-seven-locked" : ""
            } ${downClickDisabled ? "cursor-not-allowed" : ""}`}
          onClick={() => {
            if (downClickDisabled || !down) return;
            onSelect({ ...down, otype: "back" });
          }}
        >
          <div className="bet-profit-loss">
            {downBook !== 0 && (
              <span
                className={`teen1-market-book ${downBook > 0 ? "text-success" : "text-danger"
                  }`}
              >
                {formatProfitLoss(downBook)}
              </span>
            )}
          </div>

          <div className="teen1-mobile-seven-content">
            <span className="teen1-mobile-seven-odds">{down?.b ?? 0}</span>
            <span className="teen1-mobile-seven-label">DOWN</span>
          </div>


          {downLocked && <div className="lock-img" />}
        </div>
      </div>
    );
  };

  return (
    <div className="teen1-wrapper bg-table" style={{ marginTop: "5px" }}>
      {/* ========== TOP ROW (Player / Dealer) ========== */}
      <div className="teen1-top-row">
        <div className="teen1-market-container">
          {renderTable(
            "Player",
            player?.b,
            player?.l,
            player?.gstatus,
            player,
            getBookAmount(player)
          )}
        </div>

        <div className="teen1-market-container">
          {renderTable(
            "Dealer",
            dealer?.b,
            dealer?.l,
            dealer?.gstatus,
            dealer,
            getBookAmount(dealer)
          )}
        </div>
      </div>

      {/* ========== MOBILE LAYOUT ========== */}
      <div className="teen1-mobile-layout">
        {renderMobileSide(
          "Player",
          upDownPlayerUp,
          upDownPlayerDown,
          isPlayerUpBet,
          isPlayerDownBet
        )}

        <div className="teen1-mobile-center-seven">
          <img
            src="/v91/static/front/img/trape-seven.png"
            alt="7"
          />
        </div>

        {renderMobileSide(
          "Dealer",
          upDownDealerUp,
          upDownDealerDown,
          isDealerUpBet,
          isDealerDownBet
        )}
      </div>

      {/* ========== BOTTOM 7 UP/DOWN ========== */}
      <div className="teen1-bottom-row">
        <div className="teen1-bottom-container">
          <h4 className="teen1-mobile-title">Player</h4>
          {renderUpDownBox(
            upDownPlayerUp,
            upDownPlayerDown,
            isPlayerDownBet,
            isPlayerUpBet
          )}
        </div>

        <div className="teen1-bottom-container">
          <h4 className="teen1-mobile-title">Dealer</h4>
          {renderUpDownBox(
            upDownDealerUp,
            upDownDealerDown,
            isDealerDownBet,
            isDealerUpBet
          )}
        </div>
      </div>
    </div>
  );
};

export default Teen1;