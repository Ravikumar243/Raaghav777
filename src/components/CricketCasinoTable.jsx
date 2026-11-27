"use client";

import React, { useRef, useEffect, useState } from "react";
import "./RunTable.css";
import { renderMinMaxBox } from "@/libs/utils";

const CricketCasinoTable = ({
  data,
  onSelect,
  spotsData,
  bet_limit,
  bookBet,
}) => {
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});

  useEffect(() => {
    let newBlinks = {};

    data?.section?.forEach((item, rowIdx) => {
      const back = item.odds?.find((o) => o.otype === "back");

      const key = `${rowIdx}-back`;
      const prev = prevOddsRef.current[key];

      if (prev !== undefined && Number(prev) !== Number(back?.odds)) {
        newBlinks[key] = true;
      }

      prevOddsRef.current[key] = back?.odds;
    });

    if (Object.keys(newBlinks).length > 0) {
      setBlinkCells(newBlinks);

      const timer = setTimeout(() => {
        setBlinkCells({});
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [data]);

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  return (
    <div className="CricketCasinoTableNew">

      <div className="run-market-header">

        <div className="run-market-header-limit">
          {renderMinMaxBox(data?.min, data?.max, true)}
        </div>

        <div className="run-market-header-back">
          Back
        </div>

      </div>

      {/* MARKET ROWS */}
      <div className="run-market-body">

        {data?.section?.map((item, idx) => {
          const back = item.odds?.find(
            (o) => o.otype === "back"
          );

          const isSuspended =
            item?.gstatus?.length > 0 &&
            !["ACTIVE"].includes(item?.gstatus);


          // Current market ID
          const currentMarketId =
            data?.mid ?? data?.marketId ?? data?.market_id;

          // First filter bets by market ID
          const marketBets = (bookBet?.bets || []).filter((bet) => {
            const betMarketId =
              bet?.marketId ?? bet?.mid ?? bet?.market_id;

            return (
              currentMarketId != null &&
              betMarketId != null &&
              String(betMarketId) === String(currentMarketId)
            );
          });

          // Calculate profit/loss for each section
          const bets = marketBets.filter(
            (bet) => String(bet?.sectionId) === String(item?.sid)
          );

          const profitLoss =
            marketBets.length > 0
              ? marketBets.reduce((sum, bet) => {
                const amount = Number(bet?.amount || 0);
                const odds = Number(bet?.odds ?? bet?.uRate ?? 0);

                const isSelected =
                  String(bet?.sectionId) === String(item?.sid);

                if (bet?.betType === "lay") {
                  return sum + (
                    isSelected
                      ? -amount * (odds - 1)
                      : amount
                  );
                }

                return sum + (
                  isSelected
                    ? amount * (odds - 1)
                    : -amount
                );
              }, 0)
              : undefined;


          return (
            <React.Fragment key={idx}>

              {/* MAIN ROW */}
              <div className="run-market-row">

                {/* NATION */}
                <div className="run-market-name">

                  <div className="run-market-name-text">
                    {item?.nat}
                  </div>

                  {profitLoss !== undefined && (
                    <div className="run-market-book">
                      <span
                        className={`market-book ${profitLoss >= 0
                          ? "text-success"
                          : "text-danger"
                          }`}
                      >
                        {formatProfitLoss(profitLoss)}
                      </span>
                    </div>
                  )}

                </div>

                {/* ODDS */}
                <div
                  className={`run-market-odd-box ${isSuspended
                    ? "run-market-suspended"
                    : blinkCells[`${idx}-back`]
                      ? "bet-blink"
                      : ""
                    }`}
                  onClick={() =>
                    !isSuspended &&
                    onSelect(item, back, data)
                  }
                >

                  {isSuspended ? (
                    <div className="run-market-lock-overlay">
                      <div className="lock-img" />
                    </div>
                  ) : (
                    <>
                      <div className="market-odd">
                        {back?.odds || "-"}
                      </div>

                      <div className="market-volume">
                        {back?.size || "-"}
                      </div>
                    </>
                  )}

                </div>

              </div>

              {/* ITEM REMARK */}
              {item?.rem && (
                <div className="run-market-remark">
                  <marquee scrollamount="3">
                    {item.rem}
                  </marquee>
                </div>
              )}

            </React.Fragment>
          );
        })}

      </div>

      {/* MARKET REMARK */}
      {data?.rem && (
        <marquee
          scrollamount="3"
          className="market-remark-table"
        >
          {data.rem}
        </marquee>
      )}

    </div>
  );
};

export default CricketCasinoTable;