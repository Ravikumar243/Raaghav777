"use client";

import React, { useRef, useEffect, useState } from "react";
import "./RunTable.css";
import { renderMinMaxBox } from "@/libs/utils";

const OddEvenBetsTable = ({
  data,
  onSelect,
  spotsData,
  bet_limit,
  bookBet,
}) => {
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});
  const [isMobile, setIsMobile] = useState(false);


  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);



  const grouped = [[], []];

  data?.section?.forEach((item, index) => {
    const entry = {
      item,
      originalIndex: index,
    };

    if (!isMobile) {
      grouped[index % 2].push(entry);
    } else {
      grouped[0].push(entry);
    }
  });



  useEffect(() => {
    if (!data?.section) return;

    const newBlinks = {};

    data.section.forEach((item, rowIdx) => {
      ["back", "lay"].forEach((type) => {
        const oddsList =
          item?.odds
            ?.filter((o) => o?.otype === type)
            ?.sort((a, b) => a.tno - b.tno)
            ?.slice(0, 3) || [];

        oddsList.forEach((o, idx) => {
          const key = `${rowIdx}-${type}-${idx}`;

          const prev = prevOddsRef.current[key];

          if (
            prev !== undefined &&
            Number(prev) !== Number(o?.odds)
          ) {
            newBlinks[key] = true;
          }

          prevOddsRef.current[key] = o?.odds;
        });
      });
    });

    if (Object.keys(newBlinks).length > 0) {
      setBlinkCells(newBlinks);
    }
  }, [data]);

  useEffect(() => {
    if (!Object.keys(blinkCells).length) return;

    const timer = setTimeout(() => {
      setBlinkCells({});
    }, 200);

    return () => clearTimeout(timer);
  }, [blinkCells]);


  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  const formatShortAmount = (value) => {
    if (value === undefined || value === null || value === "") {
      return "-";
    }

    const num = Number(value);

    if (isNaN(num)) {
      return value;
    }

    const abs = Math.abs(num);
    const sign = num < 0 ? "-" : "";

    if (abs >= 10000000) {
      return `${sign}${(abs / 10000000)
        .toFixed(2)
        .replace(/\.?0+$/, "")}Cr`;
    }

    if (abs >= 100000) {
      return `${sign}${(abs / 100000)
        .toFixed(2)
        .replace(/\.?0+$/, "")}L`;
    }

    if (abs >= 1000) {
      return `${sign}${(abs / 1000)
        .toFixed(2)
        .replace(/\.?0+$/, "")}K`;
    }

    return num.toString();
  };

  const renderOddsList = (
    item,
    list = [],
    type,
    rowIdx,
    suspended
  ) => {
    const safeList = Array.isArray(list) ? list : [];

    return (
      <div
        className={`fancy-odds-wrapper ${type === "back"
          ? "fancy-back-wrapper"
          : "fancy-lay-wrapper"
          }`}
      >
        {safeList.slice(0, 3).map((o, idx) => {
          const key = `${rowIdx}-${type}-${idx}`;

          return (
            <div
              key={idx}
              className={`fancy-odds-box ${blinkCells[key] ? "bet-blink" : ""
                } ${type === "back"
                  ? "oddeven-back-box"
                  : "oddeven-lay-box"
                }`}
              onClick={() => {
                if (!suspended) {
                  onSelect(item, o, data);
                }
              }}
            >
              <div className="market-odd">
                {o?.odds || "-"}
              </div>

              <div className="market-volume">
                {formatShortAmount(o?.size) || "-"}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  /* =========================================================
     RENDER ROW
  ========================================================= */

  const renderRow = (item, rowIdx) => {
    /* ---------------------------------------------------------
       PROFIT / LOSS
    --------------------------------------------------------- */

    const bets = (bookBet?.bets || []).filter(
      (bet) =>
        String(bet?.sectionId) === String(item?.sid)
    );

    const profitLoss =
      bets.length > 0
        ? bets.reduce(
          (sum, bet) =>
            sum +
            (bet?.betType === "lay"
              ? -Number(bet?.amount || 0)
              : Number(bet?.amount || 0) *
              (
                parseFloat(
                  bet?.odds ||
                  bet?.uRate ||
                  0
                ) - 1
              )),
          0
        )
        : undefined;

    /* ---------------------------------------------------------
       ODD
       back = Odd
    --------------------------------------------------------- */

    const oddList = item.odds
      ?.filter((o) => o?.otype === "back")
      ?.sort((a, b) => a.tno - b.tno)
      ?.slice(0, 3) || [];

    const evenList = item.odds
      ?.filter((o) => o?.otype === "lay")
      ?.sort((a, b) => a.tno - b.tno)
      ?.slice(0, 3) || [];

    const pairCount = Math.max(oddList.length, evenList.length, 1);

    /* ---------------------------------------------------------
       SUSPENDED
    --------------------------------------------------------- */

    const suspended =
      item?.gstatus?.length > 0 &&
      !["ACTIVE"].includes(item?.gstatus);

    return (
      <React.Fragment
        key={item?.sid || rowIdx}
      >

        <div className="fancy-market-row oddeven-market-row">


          <div className="fancy-market-name">

            <div className="fancy-market-name-text">
              {item?.nat}
            </div>

            <div className="fancy-market-profit-loss">
              <span
                className={
                  Number(profitLoss) >= 0
                    ? "text-success"
                    : "text-danger"
                }
              >
                {Number(profitLoss) !== 0
                  ? formatProfitLoss(
                    profitLoss
                  )
                  : ""}
              </span>
            </div>

          </div>

          {/* ===================================================
              SUSPENDED
          =================================================== */}

          {suspended ? (
            <div className="fancy-suspended">
              <b>{item?.gstatus}</b>
            </div>
          ) : (
            <>
              {/* ===============================================
                  ODD
              =============================================== */}

              <div className="fancy-back-cell oddeven-odd-cell">
                {renderOddsList(
                  item,
                  oddList,
                  "back",
                  rowIdx,
                  suspended
                )}
              </div>

              {/* ===============================================
                  EVEN
              =============================================== */}

              <div className="fancy-back-cell oddeven-even-cell">
                {renderOddsList(
                  item,
                  evenList,
                  "lay",
                  rowIdx,
                  suspended
                )}
              </div>

              {/* ===============================================
                  MIN MAX
              =============================================== */}

              {!isMobile && (
                <div className="fancy-minmax-cell">
                  {renderMinMaxBox(
                    item?.min,
                    item?.max,
                    false
                  )}
                </div>
              )}
            </>
          )}
        </div>



        {item?.rem && (
          <div className="fancy-market-remark">
            <marquee scrollamount="3">
              {item?.rem}
            </marquee>
          </div>
        )}
      </React.Fragment>
    );
  };



  return (
    <div className="FancyBetsTableNew OddEvenBetsTableNew">
      <div className="desktop-oddeven-view">
        <div className="fancy-columns">

          {grouped
            ?.filter((col) => col?.length > 0)
            ?.map((col, colIdx) => (
              <div
                key={colIdx}
                className="fancy-column"
              >

                <div className="fancy-header-row oddeven-header-row">


                  <div className="fancy-header-name">
                  </div>


                  <div className="fancy-header-back">
                    Odd
                  </div>

                  <div className="fancy-header-back">
                    Even
                  </div>

                  {/* MIN MAX */}

                  {!isMobile && (
                    <div className="fancy-header-minmax">
                    </div>
                  )}

                </div>

                {/* =================================================
                  MARKET ROWS
              ================================================= */}

                <div className="fancy-market-rows">

                  {col.map(
                    ({
                      item,
                      originalIndex,
                    }) =>
                      renderRow(
                        item,
                        originalIndex
                      )
                  )}

                </div>

              </div>
            ))}

        </div>
      </div>


      <div className="mobile-oddeven-view">

        {data?.section?.map((item, index) => {

          const bets = (bookBet?.bets || []).filter(
            (bet) =>
              String(bet?.sectionId) === String(item?.sid)
          );

          const profitLoss =
            bets.length > 0
              ? bets.reduce(
                (sum, bet) =>
                  sum +
                  (bet?.betType === "lay"
                    ? -Number(bet?.amount || 0)
                    : Number(bet?.amount || 0) *
                    (
                      parseFloat(
                        bet?.odds ||
                        bet?.uRate ||
                        0
                      ) - 1
                    )),
                0
              )
              : undefined;

          const odd = Array.isArray(item?.odds)
            ? item.odds
              .filter((o) => o?.otype === "back")
              .sort((a, b) => a.tno - b.tno)?.[0]
            : null;

          const even = Array.isArray(item?.odds)
            ? item.odds
              .filter((o) => o?.otype === "lay")
              .sort((a, b) => a.tno - b.tno)?.[0]
            : null;

          const suspended =
            item?.gstatus?.length > 0 &&
            !["ACTIVE"].includes(item?.gstatus);

          return (
            <div
              key={item?.sid || index}
              className="mobile-oddeven-row"
            >

              {/* =====================================================
            MARKET NAME
            ===================================================== */}

              <div className="mobile-market-name">
                {item?.nat}

                {Number(profitLoss) !== 0 && (
                  <span
                    className={`mobile-market-profit ${profitLoss >= 0 ? "text-success" : "text-danger"
                      }`}
                  >
                    {formatProfitLoss(profitLoss)}
                  </span>
                )}
              </div>



              {suspended ? (

                <div className="fancy-suspended">
                  <b>{item?.gstatus}</b>
                </div>

              ) : (

                <div className="mobile-market-bottom">

                  {/* ================= ODD ================= */}

                  <div
                    className="mobile-odd-box"
                    onClick={() => {
                      if (odd) {
                        onSelect(item, odd, data);
                      }
                    }}
                  >
                    <div className="mobile-odd-value">
                      {odd?.odds || "-"}
                    </div>

                    <div className="mobile-odd-size">
                      {odd?.size || "-"}
                    </div>
                  </div>


                  {/* ================= EVEN ================= */}

                  <div
                    className="mobile-even-box"
                    onClick={() => {
                      if (even) {
                        onSelect(item, even, data);
                      }
                    }}
                  >
                    <div className="mobile-even-value">
                      {even?.odds || "-"}
                    </div>

                    <div className="mobile-even-size">
                      {even?.size || "-"}
                    </div>
                  </div>


                  {/* ================= MIN / MAX ================= */}

                  <div className="mobile-minmax">
                    <span>
                      Min:{item?.min || 0}
                    </span>

                    <span>
                      Max:{formatShortAmount(item?.max)}
                    </span>
                  </div>

                </div>

              )}

            </div>
          );
        })}

      </div>
    </div>
  );
};

export default OddEvenBetsTable;