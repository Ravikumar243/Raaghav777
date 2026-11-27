import React from "react";
import "./Teen6.css";
import { getSuitSymbol } from "@/libs/utils";
import BetLock from "./BetLock";

const Teen6 = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getOddsValue = (subtype, natContains) => {
    const item = data?.sub?.find(
      (item) => item.subtype === subtype && item.nat.includes(natContains)
    );
    if (!item) return { profitLoss: undefined };

    const bets = bookBet?.bets || [];

    if (subtype === "teen6") {
      const group = ["Player A", "Player B"];
      let totalPL = 0;
      let hasBetsInGroup = false;

      for (const bet of bets) {
        const betItem = data?.sub?.find((s) => s.sid === bet.sectionId);
        if (!betItem) continue;

        if (betItem.subtype === "teen6") {
          hasBetsInGroup = true;
          const betAmount = Number(bet.amount);
          const betOdds = parseFloat(bet.odds || bet.uRate || 0);

          if (betItem.nat === item.nat) {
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

      const profitLoss = hasBetsInGroup ? totalPL : undefined;
      return { ...item, profitLoss };
    } else {
      const matchingBets = bets.filter((bet) => bet.sectionId == item?.sid);
      if (matchingBets.length > 0) {
        const totalExposure = matchingBets.reduce((sum, bet) => sum - Number(bet.amount), 0);
        return { ...item, profitLoss: totalExposure };
      } else {
        return { ...item, profitLoss: undefined };
      }
    }
  };
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  const getCardOdds = (subtype) => {
    const item = data?.sub.find(
      (item) => item.subtype === subtype && item?.odds?.length > 0
    );
    return { ...item };
  };

  const renderSuitBoxes = () => {
    const item = getCardOdds("suit");

    return item?.odds?.map((odd) => {
      const isSuspended = item?.gstatus === "SUSPENDED";

      const profitLoss = spotsData?.sdata?.find(
        (data) =>
          data?.subId === odd?.sid &&
          item?.sid === data?.sid
      );

      return (
        <div className="teen2other-child" key={odd.sid}>

          {/* VALUE OUTSIDE BOX */}
          <div className="teen6-special-value">
            {odd?.b}
          </div>

          {/* BOX */}
          <div
            className={`casino-odds-box back teen6-special-box ${isSuspended ? "teen6-special-locked" : ""
              }`}
            onClick={() =>
              !isSuspended &&
              onSelect({
                ...item,
                otype: "back",
                nat: `${item?.nat}/${odd?.nat}`,
                subId: odd?.sid,
                b: odd.b,
              })
            }
          >

            <div className="teen6-special-icon">
              {getSuitSymbol(odd.nat)}
            </div>

            {isSuspended && (
              <BetLock content={<div className="lock-img" />} />
            )}

            {/* PROFIT / LOSS */}
            {profitLoss && (
              <div className="teen6-special-book">
                <span
                  className={`market-book ${profitLoss.amount >= 0
                    ? "text-success"
                    : "text-danger"
                    }`}
                >
                  {profitLoss.amount}
                </span>
              </div>
            )}

          </div>
        </div>
      );
    });
  };

  const renderOddEvenBoxes = () => {
    const item = getCardOdds("oddeven");

    return item?.odds?.map((odd) => {
      const isSuspended = item?.gstatus === "SUSPENDED";

      const profitLoss = spotsData?.sdata?.find(
        (data) =>
          data?.subId === odd?.sid &&
          item?.sid === data?.sid
      );

      return (
        <div className="teen2other-child" key={odd.sid}>

          {/* VALUE OUTSIDE BOX */}
          <div className="teen6-special-value">
            {odd?.b}
          </div>

          {/* BOX */}
          <div
            className={`casino-odds-box back teen6-special-box ${isSuspended ? "teen6-special-locked" : ""
              }`}
            onClick={() =>
              !isSuspended &&
              onSelect({
                ...item,
                otype: "back",
                nat: `${item?.nat}/${odd?.nat}`,
                subId: odd?.sid,
                b: odd.b,
              })
            }
          >

            {/* CENTER ODD / EVEN */}
            <div className="teen6-special-label">
              {odd?.nat}
            </div>

            {/* LOCK */}
            {isSuspended && (
              <BetLock content={<div className="lock-img" />} />
            )}

            {/* PROFIT / LOSS */}
            {profitLoss && (
              <div className="teen6-special-book">
                <span
                  className={`market-book ${profitLoss.amount >= 0
                    ? "text-success"
                    : "text-danger"
                    }`}
                >
                  {profitLoss.amount}
                </span>
              </div>
            )}

          </div>
        </div>
      );
    });
  };

  const renderCardImages = () => {
    const cardData = getCardOdds("cards");
    return cardData?.odds?.map((item, idx) => {
      const cardLabel =
        item.nat.replace("Card ", "") === "A"
          ? "A"
          : item.nat.replace("Card ", "");
      return (
        <div className="card-odd-box-ab cursor-pointer" key={idx}>
          <div className="casino-nation-book text-center">
            <strong>{item.b}</strong>
          </div>
          <div
            className={`position-relative ${cardData?.gstatus === "SUSPENDED"
              ? "teen6-card-locked"
              : ""
              }`}
            onClick={() =>
              cardData?.gstatus !== "SUSPENDED" &&
              onSelect({
                ...cardData,
                otype: "back",
                nat: `${cardData?.nat}/${item?.nat}`,
                subId: item?.sid,
                b: item.b,
              })
            }
          >
            {cardData?.gstatus === "SUSPENDED" && (
              <>
                <div className="teen6-card-overlay"></div>

                <BetLock content={<div className="lock-img" />} />
              </>
            )}

            <img
              src={`/v91/static/front/img/cards/${cardLabel}.png`}
              alt={`Card ${cardLabel}`}
            />
          </div>

          <div className="teen6-card-profit-loss">
            {(() => {
              const cardPL = spotsData?.sdata?.find(
                (entry) =>
                  String(entry?.subId) === String(item?.sid) &&
                  String(entry?.sid) === String(cardData?.sid)
              );

              console.log(cardPL,"cardPLkljls")

              return cardPL?.amount != null ? (
                <span
                  className={`market-book ${Number(cardPL.amount) >= 0
                      ? "text-danger"
                      : "text-danger"
                    }`}
                >
                  -{cardPL.amount}
                </span>
              ) : null;
            })()}
          </div>

        </div>
      );
    });
  };


  const renderMainTable = (player, isMobile = false) => {
    const main = getOddsValue("teen6", player);
    const isSuspended =
      main?.gstatus?.toUpperCase() === "SUSPENDED";

    return (
      <div className="teen6-main-section">
        {/* HEADER */}
        <div className={`teen6-main-header  ${isMobile ? "teen6-mobile-player-title-hidden" : ""}`}>
          <div
            className={`teen6-player-title ${player === "Player A"
              ? "player-a-title"
              : "player-b-title"
              }`}
          >
            {player}
          </div>

          <div className="teen6-back-header">Back</div>
          <div className="teen6-lay-header">Lay</div>
        </div>

        {/* MAIN ROW */}
        <div className="teen6-main-row">
          <div className="teen6-main-name">
            <span>{isMobile ? player : "Main"}</span>

            {main?.profitLoss !== undefined && (
              <span
                className={`market-book ${main.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                  }`}
              >
                {formatProfitLoss(main.profitLoss)}
              </span>
            )}
          </div>

          {/* BACK */}
          <div
            className={`teen6-main-odd teen6-back-box position-relative ${isSuspended ? "teen6-suspended" : ""
              }`}
            onClick={() =>
              !isSuspended &&
              main &&
              onSelect({ ...main, otype: "back" })
            }
          >
            {isSuspended && (
              <BetLock content={<div className="lock-img" />} />
            )}
            <span>{main?.b || 0}</span>
          </div>

          {/* LAY */}
          <div
            className={`teen6-main-odd teen6-lay-box position-relative ${isSuspended ? "teen6-suspended" : ""
              }`}
            onClick={() =>
              !isSuspended &&
              main &&
              onSelect({ ...main, otype: "lay" })
            }
          >
            {isSuspended && (
              <BetLock content={<div className="lock-img" />} />
            )}
            <span>{main?.l || 0}</span>
          </div>
        </div>
      </div>
    );
  };


  const renderOverUnder = (player) => {
    const under = getOddsValue("uo", `${player} Under`);
    const over = getOddsValue("uo", `${player} Over`);

    const renderUOBox = (item, label) => {
      return (
        <div className="teen6-uo-box">

          {/* LABEL */}
          <div className="teen6-uo-name">
            <span>{label}</span>

            {item?.profitLoss !== undefined && (
              <span
                className={`market-book ${item.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                  }`}
              >
                {formatProfitLoss(item.profitLoss)}
              </span>
            )}
          </div>


          <div
            className={`teen6-uo-odd position-relative ${item?.gstatus?.toUpperCase() === "SUSPENDED"
              ? "teen6-suspended"
              : ""
              }`}
            onClick={() =>
              item?.gstatus?.toUpperCase() !== "SUSPENDED" &&
              item &&
              onSelect({ ...item, otype: "back" })
            }
          >
            {item?.gstatus?.toUpperCase() === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}

            <span>{item?.b || 0}</span>
          </div>


        </div>
      );
    };

    return (
      <div className="teen6-under-over">

        {renderUOBox(under, "Under 21")}

        {renderUOBox(over, "Over 22")}

      </div>
    );
  };

  return (
    <div className="bg-table teen6-wrapper">

      {/* PLAYER A + PLAYER B */}
      <div className="teen6-casino-players">

        <div className="teen6-player-box">
          {renderMainTable("Player A")}
          {renderOverUnder("Player A")}
        </div>

        <div className="teen6-middle-divider"></div>

        <div className="teen6-player-box">
          {renderMainTable("Player B")}
          {renderOverUnder("Player B")}
        </div>

      </div>


      <div className="teen6-mobile-players">

        <div className="teen6-mobile-main-player">
          {renderMainTable("Player A", true)}
        </div>



        <div className="teen6-mobile-main-player">
          {renderMainTable("Player B", true)}
        </div>


        <div className="teen6-mobile-uo-section">

          <div className="teen6-mobile-uo-title player-a-title">
            Player A
          </div>

          {renderOverUnder("Player A")}

        </div>

        <div className="teen6-mobile-uo-section">

          <div className="teen6-mobile-uo-title player-b-title">
            Player B
          </div>

          {renderOverUnder("Player B")}

        </div>

      </div>

      <div className="teen2other mt-3">
        {renderSuitBoxes()}
        {renderOddEvenBoxes()}
        <div className="teen6-card-section">
          {renderCardImages()}
        </div>
      </div>



    </div>
  );
};

export default Teen6;
