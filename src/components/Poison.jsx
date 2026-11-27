import React from "react";
import "./Poison.css";
import BetLock from "./BetLock";

const Poison = ({ onSelect, data, type, bookBet }) => {
  const subBets = data?.sub || [];

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const getBet = (nat) => {
    const item = subBets?.find((b) => b?.nat === nat);
    if (!item) return { profitLoss: undefined };

    const bets = bookBet?.bets || [];

    if (nat === "Player A" || nat === "Player B") {
      const group = ["Player A", "Player B"];
      let totalPL = 0;
      let hasBetsInGroup = false;

      for (const bet of bets) {
        const betItem = subBets.find((s) => s.sid === bet.sectionId);
        if (!betItem) continue;

        if (group.includes(betItem.nat)) {
          hasBetsInGroup = true;
          const betAmount = Number(bet.amount);
          const betOdds = parseFloat(bet.odds || bet.uRate || 0);

          if (betItem.nat === nat) {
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
  const renderBetCell = (nat) => {
    const bet = getBet(nat);

    return (
      <td
        className="back-cell position-relative responsive-w-20 p-0"
        key={nat}
        onClick={() => onSelect({ ...bet, otype: "back" }, data)}
      >
        {bet?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}

        <div className="common-casino-nation-detail">
          <span className="text-center mx-auto">
            {bet?.b || "0"}
          </span>

          {bet?.profitLoss !== undefined && (
            <div className="casino-nation-book market-nation-book text-center">
              <span
                className={`${bet.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                  } market-book mx-auto`}
              >
                {formatProfitLoss(bet.profitLoss)}
              </span>
            </div>
          )}
        </div>
      </td>
    );
  };

  return (
    <div
      className="casino-wrapper poison-div-wrapper"
      style={{ marginTop: "5px" }}
    >
      <div className="casino-table-left-box poison-left-div">

        {["Player A", "Player B"].map((name) => {
          const bet = getBet(name);

          return (
            <div
              key={name}
              className="poison-player-row"
            >

              {/* PLAYER NAME */}
              <div className="poison-player-name">
                <div className="common-casino-nation-detail">

                  <span className="name-nowrap">
                    {name}
                  </span>

                  {bet?.profitLoss !== undefined && (
                    <span className="casino-nation-book market-nation-book w-auto">
                      <span
                        className={`${bet.profitLoss >= 0
                          ? "text-success"
                          : "text-danger"
                          } market-book w-auto`}
                      >
                        {formatProfitLoss(bet.profitLoss)}
                      </span>
                    </span>
                  )}

                </div>
              </div>


              {/* BACK */}
              <div
                className={`poison-main-cell poison-back-cell position-relative ${bet?.gstatus === "SUSPENDED" ? "poison-locked" : ""
                  }`}
                onClick={() =>
                  onSelect(
                    {
                      ...bet,
                      otype: "back",
                    },
                    data
                  )
                }
              >
                {bet?.gstatus === "SUSPENDED" && (
                  <BetLock
                    content={<div className="lock-img" />}
                  />
                )}

                {formatProfitLoss(bet?.b || "0")}
              </div>


              {/* LAY */}
              <div
                className={`poison-main-cell poison-lay-cell position-relative ${bet?.gstatus === "SUSPENDED" ? "poison-locked" : ""
                  }`}
                onClick={() =>
                  onSelect(
                    {
                      ...bet,
                      otype: "lay",
                    },
                    data
                  )
                }
              >
                {bet?.gstatus === "SUSPENDED" && (
                  <BetLock
                    content={<div className="lock-img" />}
                  />
                )}

                {formatProfitLoss(bet?.l || "0")}
              </div>

            </div>
          );
        })}

      </div>


      {/* =========================================
        VERTICAL DIVIDER
    ========================================= */}
      <div className="poison-vertical-divider"></div>


      {/* =========================================
        RIGHT - POISON
    ========================================= */}
      <div className="casino-table-right-box poison-right-div">

        {/* TITLE */}
        <div className="poison-title">
          {type}
        </div>


        {/* TOP ODDS */}
        <div className="poison-odds-row">

          {["Even", "Odd", "Red", "Black"].map((nat) => {
            const bet = getBet(`${type} ${nat}`);

            return (
              <div
                key={nat}
                className="poison-odd-value"
              >
                {formatProfitLoss(bet?.b || "0")}
              </div>
            );
          })}

        </div>


        {/* TOP BET BOXES */}
        <div className="poison-bet-row">

          {["Even", "Odd", "Red", "Black"].map((nat) => {
            const bet = getBet(`${type} ${nat}`);

            return (
              <div
                key={nat}
                className={`poison-bet-box position-relative ${bet?.gstatus === "SUSPENDED" ? "poison-locked" : ""
                  }`}
                onClick={() =>
                  onSelect(
                    {
                      ...bet,
                      otype: "back",
                    },
                    data
                  )
                }
              >

                {bet?.gstatus === "SUSPENDED" && (
                  <BetLock
                    content={<div className="lock-img" />}
                  />
                )}

                {nat === "Red" ? (
                  <div className="poison-color-icon-img">

                    <img
                      src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png"
                      alt="Red"
                      className="poison-color-icon"
                    />
                    <img
                      src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png"
                      alt="Red"
                      className="poison-color-icon"
                    />
                  </div>
                ) : nat === "Black" ? (
                  <div className="poison-color-icon-img">

                    <img
                      src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png"
                      alt="Black"
                      className="poison-color-icon"
                    />
                    <img
                      src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png"
                      alt="Black"
                      className="poison-color-icon"
                    />
                  </div>
                ) : (
                  <span className="poison-label">
                    {nat}
                  </span>
                )}
                {bet?.profitLoss !== undefined && (
                  <div className="casino-nation-book market-nation-book text-center">
                    <span
                      className={`${Number(bet.profitLoss) >= 0
                        ? "text-success"
                        : "text-danger"
                        } market-book`}
                    >
                      {formatProfitLoss(bet.profitLoss)}
                    </span>
                  </div>
                )}

              </div>
            );
          })}

        </div>


        {/* CARD ICONS */}
        <div className="poison-card-icon-row">

          <div className="poison-card-icon">
            <span className="card-black"><img src="https://cdn.926assets.com/wver/v240/static/front/img/cards/spade.png" alt="" /></span>
          </div>

          <div className="poison-card-icon">
            <span className="card-red"><img src="https://cdn.926assets.com/wver/v240/static/front/img/cards/heart.png" alt="" /></span>
          </div>

          <div className="poison-card-icon">
            <span className="card-red"><img src="https://cdn.926assets.com/wver/v240/static/front/img/cards/diamond.png" alt="" /></span>
          </div>

          <div className="poison-card-icon">
            <span className="card-black"><img src="https://cdn.926assets.com/wver/v240/static/front/img/cards/club.png" alt="" /></span>
          </div>

        </div>


        {/* BOTTOM ODDS / BET BOXES */}
        <div className="poison-bottom-row">

          {["Spade", "Heart", "Diamond", "Club"].map((nat) => {
            const bet = getBet(`${type} ${nat}`);

            return (
              <div
                key={nat}
                className={`poison-bet-box poison-bottom-box position-relative ${bet?.gstatus === "SUSPENDED" ? "poison-locked" : ""
                  }`}
                onClick={() =>
                  onSelect(
                    {
                      ...bet,
                      otype: "back",
                    },
                    data
                  )
                }
              >

                {bet?.gstatus === "SUSPENDED" && (
                  <BetLock
                    content={<div className="lock-img" />}
                  />
                )}

                <span className="poison-bottom-odd">
                  {formatProfitLoss(bet?.b || "0")}
                </span>

                {bet?.profitLoss !== undefined && (
                  <div className="casino-nation-book market-nation-book text-center">
                    <span
                      className={`${Number(bet.profitLoss) >= 0
                          ? "text-success"
                          : "text-danger"
                        } market-book`}
                    >
                      {formatProfitLoss(bet.profitLoss)}
                    </span>
                  </div>
                )}

              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
};

export default Poison;