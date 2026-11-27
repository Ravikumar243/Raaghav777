import React from "react";
import "./Aaa.css";
import BetLock from "./BetLock";

const Aaa = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const players = ["Amar", "Akbar", "Anthony"];
  const evenOdd = ["Even", "Odd"];
  const redBlack = ["Red", "Black"];
  const underOver = ["Under 7", "Over 7"];
  const cards = [
    "A",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
  ];

  const getSubByNat = (nat) => data?.sub?.find((item) => item.nat === nat);

  const getPL = (nat) => {
    const item = getSubByNat(nat);
    if (!item) return undefined;
    const bets = bookBet?.bets || [];

    if (players.includes(nat)) {
      let totalPL = 0;
      let hasBetsInGroup = false;

      for (const bet of bets) {
        const betItem = data?.sub?.find((s) => s.sid === bet.sectionId);
        if (!betItem) continue;

        if (players.includes(betItem.nat)) {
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

      return hasBetsInGroup ? totalPL : undefined;
    } else {
      const matchingBets = bets.filter((bet) => bet.sectionId == item?.sid);
      if (matchingBets.length > 0) {
        return matchingBets.reduce((sum, bet) => sum - Number(bet.amount), 0);
      } else {
        return undefined;
      }
    }
  };

  const renderLockIfSuspended = (item) =>
    item?.gstatus === "SUSPENDED" && (
      <BetLock content={<div className="lock-img" />} />
    );
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  return (
    <div className="casino-table" style={{ marginTop: "5px" }}>
      {/* <div className="d-flex"> */}
      <div className="aaa-top-box-main">
        {players.map((name, i) => {
          const item = getSubByNat(name);
          const profitLoss = getPL(name);
          return (
            <div className="aaa-top-box" key={name}>
              <div className="text-center title-responsive">
                <b>{`${String.fromCharCode(65 + i)}. ${name}`}</b>
                {profitLoss !== undefined && (
                  <div className="casino-nation-book  d-md-none">
                    <span
                      className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                        } market-book `}
                    >
                      {formatProfitLoss(profitLoss)}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <div className="d-flex gap-0 gap-md-2">
                  <div
                    className={`casino-odds-box back w-100 rounded-0 position-relative ${item?.gstatus === "SUSPENDED" ? "aaa-locked" : ""
                      }`}
                    onClick={() => onSelect({ ...item, otype: "back" })}
                  >
                    {renderLockIfSuspended(item)}
                    {item?.b}
                  </div>
                  <div
                    className={`casino-odds-box lay w-100 rounded-0 position-relative ${item?.gstatus === "SUSPENDED" ? "aaa-locked" : ""
                      }`}
                    onClick={() => onSelect({ ...item, otype: "lay" })}
                  >
                    {renderLockIfSuspended(item)}
                    {item?.l}
                  </div>
                </div>
                {profitLoss !== undefined && (
                  <div className="casino-nation-book  text-center d-none d-md-block">
                    <span
                      className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                        } market-book `}
                    >
                      {formatProfitLoss(profitLoss)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* </div> */}

      <div className="casino-table-box flex-nowrap p-0 d-flex mt-3 gap-1 pe-1">
        {/* EVEN/ODD */}
        <div
          className="casino-table-left-box border-new p-1 pb-0 flex-column"
          style={{ width: "33.33%" }}
        >
          {evenOdd.map((label) => {
            const item = getSubByNat(label);
            const profitLoss = getPL(label);
            return (
              <div className="lucky7odds w-100 mb-1" key={label}>
                <div className="casino-odds text-center">{item?.b}</div>
                <div
                  className={`casino-odds-box back casino-odds-box-theme position-relative ${item?.gstatus === "SUSPENDED" ? "aaa-locked" : ""
                    }`}
                  style={{ margin: "5px 0px" }}
                  onClick={() => onSelect({ ...item, otype: "back" })}
                >
                  {renderLockIfSuspended(item)}
                  <span className="casino-odds">
                    {label}

                    {profitLoss !== undefined && (
                      <div className="casino-nation-book text-center">
                        <span
                          className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                            } market-book mx-auto`}
                        >
                          {formatProfitLoss(profitLoss)}
                        </span>
                      </div>
                    )}

                  </span>
                </div>

              </div>
            );
          })}
        </div>

        {/* RED/BLACK */}
        <div
          className="casino-table-left-box border-new p-1  pb-0 flex-column"
          style={{ width: "33.33%" }}
        >
          {redBlack.map((label) => {
            const item = getSubByNat(label);
            const profitLoss = getPL(label);
            return (
              <div className="lucky7odds w-100 mb-1" key={label}>
                <div className="casino-odds text-center">{item?.b}</div>
                <div
                  className={`casino-odds-box back casino-odds-box-theme position-relative ${item?.gstatus === "SUSPENDED" ? "aaa-locked" : ""
                    }`}
                  style={{ margin: "5px 0px" }}
                  onClick={() => onSelect({ ...item, otype: "back" })}
                >
                  {renderLockIfSuspended(item)}

                  <span className="casino-odds">
                    <span className="card-icon d-flex justify-content-center align-items-center gap-2">
                      {label === "Red" ? (
                        <>
                          <img
                            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png"
                            alt="Heart"
                            className="red-black-card-icon"
                          />
                          <img
                            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png"
                            alt="Diamond"
                            className="red-black-card-icon"
                          />
                        </>
                      ) : (
                        <>
                          <img
                            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png"
                            alt="Spade"
                            className="red-black-card-icon"
                          />
                          <img
                            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png"
                            alt="Club"
                            className="red-black-card-icon"
                          />
                        </>
                      )}
                    </span>
                    {profitLoss !== undefined && (
                      <div className="casino-nation-book  text-center">
                        <span
                          className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                            } market-book mx-auto`}
                        >
                          {formatProfitLoss(profitLoss)}
                        </span>
                      </div>
                    )}
                  </span>
                </div>

              </div>
            );
          })}
        </div>

        {/* UNDER/OVER 7 */}
        <div
          className="casino-table-left-box border-new p-1 pb-0 flex-column"
          style={{ width: "33.33%" }}
        >
          {underOver.map((label) => {
            const item = getSubByNat(label);
            const profitLoss = getPL(label);
            return (
              <div className="lucky7odds w-100 mb-1" key={label}>
                <div className="casino-odds text-center">{item?.b}</div>
                <div
                  className={`casino-odds-box back casino-odds-box-theme position-relative ${item?.gstatus === "SUSPENDED" ? "aaa-locked" : ""
                    }`}
                  style={{ margin: "5px 0px" }}
                  onClick={() => onSelect({ ...item, otype: "back" })}
                >
                  {renderLockIfSuspended(item)}
                  <span className="casino-odds">
                    {label}

                    {profitLoss !== undefined && (
                      <div className="casino-nation-book text-center">
                        <span
                          className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                            } market-book mx-auto`}
                        >
                          {formatProfitLoss(profitLoss)}
                        </span>
                      </div>
                    )}
                  </span>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      <div className="casino-table-full-box-aaa aaacards mt-3">
        <div className="casino-odds w-100 text-center mb-2">
          {getSubByNat(`Card A`)?.b ?? 0}
        </div>
        <div className="d-flex justify-content-center flex-wrap">
          {cards.map((card) => {
            const item = getSubByNat(`Card ${card}`);
            const profitLoss = getPL(`Card ${card}`);
            return (
              <div className="card-odd-box-ab cursor-pointer" key={card}>
                <div
                  className={`position-relative text-center ${item?.gstatus === "SUSPENDED" ? "aaa-locked" : ""
                    }`}
                  onClick={() => onSelect({ ...item, otype: "back" })}
                >
                  {renderLockIfSuspended(item)}
                  <img
                    src={`/v91/static/front/img/cards/${card}.png`}
                    alt={`Card ${card}`}
                  />
                  {profitLoss !== undefined && (
                    <div className="casino-nation-book  text-center">
                      <span
                        className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                          } market-book `}
                      >
                        {formatProfitLoss(profitLoss)}
                      </span>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Aaa;
