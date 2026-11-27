"use client";

import React, { useRef, useEffect, useState } from "react";
import "./RunTable.css";
import { renderMinMaxBox } from "@/libs/utils";

const FancyBetsOneTable = ({
  data,
  onSelect,
  spotsData,
  isPart = true,
  selectedBet,
  stake,
  bet_limit,
}) => {
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  /* =========================================================
     GROUP DATA
     Desktop  -> 2 columns
     Mobile   -> 1 column
  ========================================================= */

  const grouped = [[], []];

  data?.section?.forEach((item, i) => {
    if (!isMobile) {
      grouped[i % 2].push(item);
    } else {
      grouped[0].push(item);
    }
  });

  /* =========================================================
     SCREEN SIZE
  ========================================================= */

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  /* =========================================================
     ODDS BLINK
  ========================================================= */

  useEffect(() => {
    if (!data?.section) return;

    const newBlinks = {};

    data.section.forEach((item, rowIdx) => {
      ["back", "lay"].forEach((type) => {
        const oddsList =
          item.odds
            ?.filter((o) => o.otype === type)
            ?.sort((a, b) => a.tno - b.tno)
            ?.slice(0, 3) || [];

        oddsList.forEach((o, idx) => {
          const key = `${rowIdx}-${type}-${idx}`;

          const prev = prevOddsRef.current[key];

          if (
            prev !== undefined &&
            Number(prev) !== Number(o.odds)
          ) {
            newBlinks[key] = true;
          }

          prevOddsRef.current[key] = o.odds;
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
    if (value === undefined || value === null) {
      return "";
    }

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  const getProfitLoss = (item) =>
    spotsData?.sdata?.find(
      (spot) => String(spot?.sid) === String(item?.sid)
    )?.amount || 0;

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
    list,
    type,
    rowIdx,
    suspended
  ) => {
    return (
      <div
        className={`fancy-odds-wrapper ${type === "back"
          ? "fancy-back-wrapper"
          : "fancy-lay-wrapper"
          }`}
      >
        {list.slice(0, 3).map((o, idx) => {
          const key = `${rowIdx}-${type}-${idx}`;

          return (
            <div
              key={idx}
              className={`fancy-odds-box ${blinkCells[key] ? "bet-blink" : ""
                }`}
              onClick={() =>
                !suspended &&
                onSelect(item, o, data)
              }
            >
              <div className="market-odd">
                {o.odds || "-"}
              </div>

              <div className="market-volume">
                {formatShortAmount(o.size) || "-"}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  /* =========================================================
     ROW
  ========================================================= */

  const renderRow = (item, rowIdx) => {
    const profitLoss = getProfitLoss(item);

    /* BACK */

    const yesList =
      item.odds
        ?.filter((o) => o.otype === "back")
        ?.sort((a, b) => a.tno - b.tno) || [];

    /* LAY */

    const noList =
      item.odds
        ?.filter((o) => o.otype === "lay")
        ?.sort((a, b) => a.tno - b.tno) || [];

    /* SUSPENDED */

    const suspended =
      item?.gstatus?.length > 0 &&
      !["ACTIVE"].includes(item?.gstatus);

    return (
      <React.Fragment key={item?.sid || rowIdx}>

        {/* ==========================================
            MAIN ROW
        ========================================== */}

        <div className="fancy-market-row">

          {/* ========================================
              MARKET NAME
          ======================================== */}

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
                {formatProfitLoss(profitLoss)}
              </span>
            </div>

          </div>


          {suspended ? (
            <div className="fancy-suspended">
              <b>{item?.gstatus}</b>
            </div>
          ) : (
            <>
              {/* BACK */}
              <div className="fancy-back-cell">
                {renderOddsList(
                  item,
                  yesList,
                  "back",
                  rowIdx,
                  suspended
                )}
              </div>

              {/* LAY */}
              <div className="fancy-lay-cell">
                {renderOddsList(
                  item,
                  noList,
                  "lay",
                  rowIdx,
                  suspended
                )}
              </div>
            </>
          )}

          {/* MIN MAX - ALWAYS SHOW ON DESKTOP */}
          {!isMobile && (
            <div className="fancy-minmax-cell">
              {renderMinMaxBox(
                item?.min,
                item?.max,
                false
              )}
            </div>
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
    <div className="FancyBetsOneTableNew">


      <div className="desktop-oddeven-view">
        <div className="fancy-columns">

          {grouped
            ?.filter((item) => item?.length > 0)
            ?.map((col, colIdx) => (

              <div
                key={colIdx}
                className="fancy-column"
              >


                <div className="fancy-header-row">

                  <div className="fancy-header-name">
                  </div>

                  <div className="fancy-header-back">
                    Back
                  </div>

                  <div className="fancy-header-lay">
                    Lay
                  </div>

                  {!isMobile && (
                    <div className="fancy-header-minmax">
                    </div>
                  )}

                </div>

                {/* ====================================
                  ROWS
              ==================================== */}

                <div className="fancy-market-rows">

                  {col.map((item, rowIdx) =>
                    renderRow(
                      item,
                      colIdx *
                      data.section.length +
                      rowIdx
                    )
                  )}

                </div>

              </div>

            ))}

        </div>
      </div>

      <div className="mobile-oddeven-view">

        {data?.section?.map((item, index) => {
          const profitLoss = getProfitLoss(item);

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
            <React.Fragment key={item?.sid || index}>

              <div className="mobile-oddeven-row">

                {/* =========================================
              MARKET NAME
          ========================================= */}

                <div className="mobile-market-name">
                  <span className="mobile-market-name-text">
                    {item?.nat}
                  </span>

                  {Number(profitLoss) !== 0 && (
                    <span
                      className={`mobile-market-profit ${profitLoss >= 0 ? "text-success" : "text-danger"
                        }`}
                    >
                      {formatProfitLoss(profitLoss)}
                    </span>
                  )}
                </div>



                <div className="mobile-market-bottom">
                  {suspended ? (
                    /* SUSPENDED – covers Back + Lay only */
                    <div className="mobile-suspended-odds">
                      <b>{item?.gstatus || "SUSPENDED"}</b>
                    </div>
                  ) : (
                    <>
                      {/* BACK */}
                      <div
                        className="mobile-even-box"
                        onClick={() => {
                          if (!suspended && odd) {
                            onSelect(item, odd, data);
                          }
                        }}
                      >
                        <div className="mobile-even-value">
                          {odd?.odds || "-"}
                        </div>
                        <div className="mobile-even-size">
                          {odd?.size || "-"}
                        </div>
                      </div>

                      {/* LAY */}
                      <div
                        className="mobile-odd-box"
                        onClick={() => {
                          if (!suspended && even) {
                            onSelect(item, even, data);
                          }
                        }}
                      >
                        <div className="mobile-odd-value">
                          {even?.odds || "—"}
                        </div>
                        <div className="mobile-odd-size">
                          {even?.size || ""}
                        </div>
                      </div>
                    </>
                  )}

                  {/* MIN / MAX – always visible */}
                  <div className="mobile-minmax">
                    <span>Min:{item?.min || 0}</span>
                    <span>Max:{formatShortAmount(item?.max)}</span>
                  </div>
                </div>

              </div>


              {/* =========================================
            REMARK
        ========================================= */}

              {item?.rem && (
                <div className="fancy-market-remark">
                  <marquee scrollamount="3">
                    {item?.rem}
                  </marquee>
                </div>
              )}

            </React.Fragment>
          );
        })}

      </div>

    </div>
  );
};

export default FancyBetsOneTable;