import React from "react";
import "./Race17.css"
import BetLock from "./BetLock";

const Race17 = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  return (
    <div
      className="com-casino-table-box raceto17 bg-table"
      style={{ marginTop: "5px", paddingTop: "10px" }}
    >
      
      {data?.sub?.map((item) => {
        const isSuspended = item.gstatus === "SUSPENDED";
        const bets = bookBet?.bets || [];
        const group = data?.sub?.map((s) => s.nat) || [];
        let profitLoss;
        let hasBetsInGroup = false;

        if (bets.length > 0) {
          let totalPL = 0;
          for (const bet of bets) {
            const betItem = data?.sub?.find((s) => s.sid === bet.sectionId);
            if (!betItem) continue;

            if (group.includes(betItem.nat)) {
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
          profitLoss = hasBetsInGroup ? totalPL : undefined;
        }

        return (
          <div
            key={item.sid}
            className="casino-odd-box-container-queen text-center"
          >
            <div className="team-name w-100">
              <b>{item.nat}</b>
              {profitLoss !== undefined && (
                <div className="mobile-profitloss casino-nation-book  w-100">
                  <span
                    className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                      } market-book `}
                  >
                    {formatProfitLoss(profitLoss)}
                  </span>
                </div>
              )}
            </div>

            <div
              className={`box blue position-relative casino-odds-box ${isSuspended ? "race17-locked" : ""
                }`}
              style={{ padding: "5px 0px", flex: "unset" }}
              onClick={() =>
                !isSuspended && onSelect({ ...item, otype: "back" })
              }
            >
              {isSuspended && (
                <div className="race17-lock-wrapper">
                  <BetLock content={<div className="lock-img" />} />
                </div>
              )}

              <b>{item.b}</b>
            </div>
            <div
              className={`box pink position-relative casino-odds-box ${isSuspended ? "race17-locked" : ""
                }`}
              style={{ padding: "5px 0px", flex: "unset" }}
              onClick={() =>
                !isSuspended && onSelect({ ...item, otype: "lay" })
              }
            >
              {isSuspended && (
                <div className="race17-lock-wrapper">
                  <BetLock content={<div className="lock-img" />} />
                </div>
              )}

              <b>{item.l}</b>
            </div>
            {profitLoss !== undefined && (
              <div className="desktop-profitloss casino-nation-book text-center w-100">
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
  );
};

export default Race17;
