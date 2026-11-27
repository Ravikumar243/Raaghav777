import React from "react";
import "./Teen20C.css";
import BetLock from "./BetLock";
import { calculateExposure, isBetOnRunner } from "./casinoExposure";

const Teen20C = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const getBet = (label) => {
    const item = data?.sub?.find(
      (item) => item?.nat?.trim() === label
    );

    if (!item) return { profitLoss: undefined };

    let profitLoss;

    // Independent calculation for all A/B markets
    const independentLabels = [
      "Player A",
      "Player B",
      "3 Baccarat A",
      "3 Baccarat B",
      "Total A",
      "Total B",
      "Pair Plus A",
      "Pair Plus B",
    ];

    if (independentLabels.includes(label)) {
      const matchedBets = (bookBet?.bets || []).filter((bet) =>
        isBetOnRunner(bet, item)
      );

      if (matchedBets.length > 0) {
        const totalAmount = matchedBets.reduce(
          (total, bet) =>
            total + Math.abs(Number(bet.amount) || 0),
          0
        );

        profitLoss = -Math.round(totalAmount);
      }
    } else {
      // Existing calculation for remaining markets
      const spot = spotsData?.sdata?.find(
        (d) => String(d?.sid) === String(item?.sid)
      );

      profitLoss =
        spot?.amount !== undefined
          ? spot.amount
          : calculateExposure(
            item,
            data?.sub,
            bookBet?.bets
          );
    }

    return { ...item, profitLoss };
  };


  const getDisplayBet = (label) => {
    return getBet(label);
  };
  const totalA = getBet("Total A");
  const totalB = getBet("Total B");
  const pairPlusA = getBet("Pair Plus A");
  const pairPlusB = getBet("Pair Plus B");

  const isTotalABet = Math.abs(totalA?.profitLoss || 0) > 0;
  const isTotalBBet = Math.abs(totalB?.profitLoss || 0) > 0;
  const isPairPlusABet = Math.abs(pairPlusA?.profitLoss || 0) > 0;
  const isPairPlusBBet = Math.abs(pairPlusB?.profitLoss || 0) > 0;
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };


  const renderCell = (label) => {
    const bet = getDisplayBet(label);
    const isSuspended = bet?.gstatus === "SUSPENDED";

    return (
      <div
        className={`common-casino-nation-detail ${isSuspended
          ? "baccarat-locked teen20c-desktop-suspended"
          : ""
          }`}
      >
        {isSuspended && (
          <div className="teen20c-desktop-lock">
            <div className="lock-img" />
          </div>
        )}

        {!isSuspended && (
          <span className="text-center mx-auto">
            <b>{bet?.b ?? "-"}</b>
          </span>
        )}

        {Number(bet?.profitLoss) < 0 && (
          <div className="casino-nation-book text-center mx-auto teen20c-desktop-amount">
            <span
              className={`market-book ${Number(bet.profitLoss) >= 0
                ? "text-success"
                : "text-danger"
                }`}
            >
              {formatProfitLoss(bet.profitLoss)}
            </span>
          </div>
        )}
      </div>
    );
  };



  const renderMobileCell = (label) => {
    const bet = getDisplayBet(label);
    const isSuspended = bet?.gstatus === "SUSPENDED";

    return (
      <div
        className={`teen20-mobile-cell-content ${isSuspended ? "mobile-suspended-content" : ""
          }`}
      >
        {isSuspended && (
          <div className="teen20-mobile-lock">
            <BetLock content={<div className="lock-img" />} />
          </div>
        )}

        {!isSuspended && (
          <span className="teen20-mobile-odds">
            {bet?.b ?? "-"}
          </span>
        )}

        {Number(bet?.profitLoss) < 0 && (
          <span
            className={`teen20-mobile-bet-amount ${Number(bet.profitLoss) >= 0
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


  const renderSuitRow = (blackLabel, redLabel) => {
    const blackBet = getBet(blackLabel);
    const redBet = getBet(redLabel);

    const blackSuspended = blackBet?.gstatus === "SUSPENDED";
    const redSuspended = redBet?.gstatus === "SUSPENDED";

    return (
      <div className="casino-rb-box-container">

        <div
          className="casino-rb-box blackContainer"
          onClick={() =>
            !blackSuspended && onSelect(blackBet, data)
          }
        >
          <div
            className={`casino-rb-box-player blackbox back ${blackSuspended ? "baccarat-locked" : ""
              }`}
          >
            <div className="d-flex text-right red-black-img">
              <img src="/v91/static/front/img/icons/spade.png" />
              <img src="/v91/static/front/img/icons/club.png" />
            </div>

            <div>
              {blackSuspended ? (
                <div className="lock-img" />
              ) : (
                renderCell(blackLabel)
              )}
            </div>
          </div>
        </div>

        {/* RED */}
        <div
          className="casino-rb-box redContainer"
          onClick={() =>
            !redSuspended && onSelect(redBet, data)
          }
        >
          <div
            className={`casino-rb-box-player blackbox back ${redSuspended ? "baccarat-locked" : ""
              }`}
          >
            <div className="d-flex text-left red-black-img">
              <img src="/v91/static/front/img/icons/heart.png" />
              <img src="/v91/static/front/img/icons/diamond.png" />
            </div>

            <div className="text-right">
              {redSuspended ? (
                <div className="lock-img" />
              ) : (
                renderCell(redLabel)
              )}
            </div>
          </div>
        </div>

      </div>
    );
  };

  const renderPlayerSection = (player) => {
    const suffix = player === "A" ? "A" : "B";
    return (
      <div className={`baccarat-box com-casino-table-child-box border-0 bg-table-row player-${suffix}`}>

        <div className="player-header bg-transparent casino-table-header">
          Player {suffix}
        </div>


        <div className="casino-bl-box baccarat-div-header">

          <div className="baccarat-div-title">
            <span> {`Player ${suffix}`}</span>
          </div>

          <div className="baccarat-div-title">
            <span>{`3 Baccarat ${suffix}`}</span>
          </div>

          <div className="baccarat-div-title">
            <span> {`Total ${suffix}`}</span>
          </div>

          <div className="baccarat-div-title">
            <span>{`Pair Plus ${suffix}`}</span>
          </div>

        </div>


        <div className="casino-bl-box  ">

          <div
            className="back casino-bl-box-item position-relative"
            onClick={() =>
              onSelect(getBet(`Player ${suffix}`), data)
            }
          >
            {renderCell(`Player ${suffix}`)}
          </div>

          <div
            className="back casino-bl-box-item position-relative"
            onClick={() =>
              onSelect(getBet(`3 Baccarat ${suffix}`), data)
            }
          >
            {renderCell(`3 Baccarat ${suffix}`)}
          </div>

          <div
            className="back casino-bl-box-item position-relative"
            onClick={() =>
              onSelect(getBet(`Total ${suffix}`), data)
            }
          >
            {renderCell(`Total ${suffix}`)}
          </div>

          <div
            className="back casino-bl-box-item  position-relative"
            onClick={() =>
              onSelect(getBet(`Pair Plus ${suffix}`), data)
            }
          >
            {renderCell(`Pair Plus ${suffix}`)}
          </div>

        </div>

        {renderSuitRow(
          `Black ${suffix}`,
          `Red ${suffix}`
        )}

      </div>
    );
  };

  return (
    <>
      <div
        className="baccarat-wrapper com-casino-table-box bg-table"
        style={{ marginTop: "5px" }}
      >
        {renderPlayerSection("A")}
        <div className="baccarat-center-box"></div>

        {renderPlayerSection("B")}


      </div>


      <div className="teen20-mobile">

        {/* Header */}
        <div className="teen20-mobile-header">
          <div className="teen20-mobile-label"></div>
          <div className="teen20-mobile-player player-a-title">
            PLAYER A
          </div>
          <div className="teen20-mobile-player player-b-title">
            PLAYER B
          </div>
        </div>

        {/* PLAYER */}
        <div className="teen20-mobile-row">
          <div className="teen20-mobile-label">
            PLAYER
          </div>


          <div
            className={`teen20-mobile-cell ${getBet("Player A")?.gstatus === "SUSPENDED"
              ? "baccarat-locked"
              : ""
              }`}
            onClick={() => {
              const bet = getBet("Player A");
              if (bet?.gstatus !== "SUSPENDED") {
                onSelect(bet, data);
              }
            }}
          >
            {renderMobileCell("Player A")}
          </div>




          <div
            className={`teen20-mobile-cell ${getBet("Player B")?.gstatus === "SUSPENDED"
              ? "baccarat-locked"
              : ""
              }`}
            onClick={() => {
              const bet = getBet("Player B");
              if (bet?.gstatus !== "SUSPENDED") {
                onSelect(bet, data);
              }
            }}
          >
            {renderMobileCell("Player B")}
          </div>


        </div>

        {/* 3 BACCARAT */}

        <div className="teen20-mobile-row">
          <div className="teen20-mobile-label">
            3 BACCARAT
          </div>

          <div
            className={`teen20-mobile-cell ${getBet("3 Baccarat A")?.gstatus === "SUSPENDED"
              ? "baccarat-locked"
              : ""
              }`}
            onClick={() => {
              const bet = getBet("3 Baccarat A");
              if (bet?.gstatus !== "SUSPENDED") {
                onSelect(bet, data);
              }
            }}
          >
            {renderMobileCell("3 Baccarat A")}
          </div>

          <div
            className={`teen20-mobile-cell ${getBet("3 Baccarat B")?.gstatus === "SUSPENDED"
              ? "baccarat-locked"
              : ""
              }`}
            onClick={() => {
              const bet = getBet("3 Baccarat B");
              if (bet?.gstatus !== "SUSPENDED") {
                onSelect(bet, data);
              }
            }}
          >
            {renderMobileCell("3 Baccarat B")}
          </div>
        </div>


        {/* TOTAL */}

        {/* TOTAL */}
        <div className="teen20-mobile-row">
          <div className="teen20-mobile-label">
            TOTAL
          </div>

          {["Total A", "Total B"].map((label) => (
            <div
              key={label}
              className={`teen20-mobile-cell ${getBet(label)?.gstatus === "SUSPENDED"
                ? "baccarat-locked"
                : ""
                }`}
              onClick={() => {
                const bet = getBet(label);
                if (bet?.gstatus !== "SUSPENDED") {
                  onSelect(bet, data);
                }
              }}
            >
              {renderMobileCell(label)}
            </div>
          ))}
        </div>

        {/* PAIR PLUS */}
        <div className="teen20-mobile-row">
          <div className="teen20-mobile-label">
            PAIR PLUS
          </div>

          {["Pair Plus A", "Pair Plus B"].map((label) => (
            <div
              key={label}
              className={`teen20-mobile-cell ${getBet(label)?.gstatus === "SUSPENDED"
                ? "baccarat-locked"
                : ""
                }`}
              onClick={() => {
                const bet = getBet(label);
                if (bet?.gstatus !== "SUSPENDED") {
                  onSelect(bet, data);
                }
              }}
            >
              {renderMobileCell(label)}
            </div>
          ))}
        </div>


        {/* BLACK SUITS */}

        {/* BLACK SUITS */}
        <div className="teen20-mobile-row">
          <div className="teen20-mobile-suit-label">
            <img src="/v91/static/front/img/icons/spade.png" />
            <img src="/v91/static/front/img/icons/club.png" />
          </div>

          {["Black A", "Black B"].map((label) => (
            <div
              key={label}
              className={`teen20-mobile-cell ${getBet(label)?.gstatus === "SUSPENDED"
                ? "baccarat-locked"
                : ""
                }`}
              onClick={() => {
                const bet = getBet(label);
                if (bet?.gstatus !== "SUSPENDED") {
                  onSelect(bet, data);
                }
              }}
            >
              {renderMobileCell(label)}
            </div>
          ))}
        </div>

        {/* RED SUITS */}
        <div className="teen20-mobile-row">
          <div className="teen20-mobile-suit-label">
            <img src="/v91/static/front/img/icons/heart.png" />
            <img src="/v91/static/front/img/icons/diamond.png" />
          </div>

          {["Red A", "Red B"].map((label) => (
            <div
              key={label}
              className={`teen20-mobile-cell ${getBet(label)?.gstatus === "SUSPENDED"
                ? "baccarat-locked"
                : ""
                }`}
              onClick={() => {
                const bet = getBet(label);
                if (bet?.gstatus !== "SUSPENDED") {
                  onSelect(bet, data);
                }
              }}
            >
              {renderMobileCell(label)}
            </div>
          ))}
        </div>


      </div>
    </>
  );
};

export default Teen20C;
