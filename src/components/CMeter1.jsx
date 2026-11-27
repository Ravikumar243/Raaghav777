import React, { useState } from "react";
import "./CMeter1.css";
import BetLock from "./BetLock";
// import BetLock from "./BetLock";

const CMeter1 = ({ data, onSelect, bookBet }) => {
  const [activeBtn, setActiveBtn] = useState(null);
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  return (
    <div className="one-card-meter mt-1">
      <div className="meter-btns">
        {data?.sub?.map((item, i) => {
          const isSuspended = item.gstatus === "SUSPENDED";
          const isFighterA = item.nat.includes("A");
          const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
          const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0) : undefined;
          return (
            <div key={"cmeter1" + item.sid} className="meter-btn">
              <div className="meter-btn-box">
                <button
                  onMouseEnter={() => setActiveBtn(item.sid)}
                  onMouseLeave={() => setActiveBtn(null)}
                  onClick={() => {
                    if (!isSuspended) {
                      onSelect({ ...item, otype: "back" });
                    }
                  }}
                  className={`btn back ${isFighterA ? "btn-fighter-1" : "btn-fighter-2"
                    } ${activeBtn === item.sid && !isSuspended ? "active" : ""}`}
                >
                  {isFighterA ? (
                    <>
                      {item.nat}
                      <img src="/v91/static/front/img/fight.png" alt="Fight" />
                    </>
                  ) : (
                    <>
                      <img src="/v91/static/front/img/fight.png" alt="Fight" />
                      {item.nat}
                    </>
                  )}

                  {isSuspended && (
                    <div className="cmeter-suspended-overlay">
                      <BetLock content={<div className="lock-img" />} />
                    </div>
                  )}
                </button>
              </div>
              {profitLoss !== undefined && (
                <div className=" casino-nation-book  text-center">
                  <span
                    className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                      } market-book `}
                  >
                    {formatProfitLoss(profitLoss)}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CMeter1;
