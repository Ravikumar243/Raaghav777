"use client";

import React, { useRef, useEffect, useState } from "react";
import "./RunTable.css";
import { formatNumber, renderMinMaxBox } from "@/libs/utils";

const BookmakerTable = ({
  data,
  onSelect,
  selectedBet,
  stake,
  spotsData,
  isCasino = false,
}) => {
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});

  useEffect(() => {
    let newBlinks = {};

    data?.section?.forEach((item, idx) => {
      ["back", "lay"].forEach((type) => {
        const oddsObj = item.odds?.find(
          (o) => o.otype === type
        );

        const key = `${idx}-${type}`;
        const prev = prevOddsRef.current[key];

        if (
          prev !== undefined &&
          Number(prev) !== Number(oddsObj?.odds)
        ) {
          newBlinks[key] = true;
        }

        prevOddsRef.current[key] = oddsObj?.odds;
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

  // ===============================
  // FORMAT PROFIT / LOSS
  // ===============================
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) {
      return "";
    }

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
      return `${sign}${(abs / 10000000).toFixed(2).replace(/\.?0+$/, "")}Cr`;
    }

    if (abs >= 100000) {
      return `${sign}${(abs / 100000).toFixed(2).replace(/\.?0+$/, "")}L`;
    }

    if (abs >= 1000) {
      return `${sign}${(abs / 1000).toFixed(2).replace(/\.?0+$/, "")}K`;
    }

    return num.toString();
  };

  const isInvalidOdd = (odd) => {
    const value = odd?.odds;

    return (
      value === undefined ||
      value === null ||
      value === "" ||
      value === "-" ||
      Number(value) === 0
    );
  };

  const maxOddsColumns = Math.max(
    ...(data?.section || []).map((item) => {
      const backCount = item?.odds?.filter(
        (o) => o?.otype === "back"
      ).length || 0;

      const layCount = item?.odds?.filter(
        (o) => o?.otype === "lay"
      ).length || 0;

      return Math.max(backCount, layCount, 1);
    }),
    1
  );



  return (
    <div
      className={`bookmaker-table BookmakerTableNew ${isCasino ? "casino-bookmaker-table" : ""
        }`}
    >

      <div className="bookmaker-content">

        {/* Min Max + Back + Lay */}
        <div className="bookmaker-market-header">

          <div className="bookmaker-minmax">
            {renderMinMaxBox(data?.min, data?.max, true)}
          </div>

          <div className="bookmaker-header-odds">
            <div className="bookmaker-back">
              Back
            </div>

            <div className="bookmaker-lay">
              Lay
            </div>




          </div>

          {data.section.map((item, idx) => {
            const isSuspended =
              item?.gstatus?.length > 0 &&
              !["ACTIVE"].includes(item?.gstatus);

            return (
              <>
                {maxOddsColumns === 3 && !isSuspended && (
                  <>
                    <div className="bookmaker-header-empty"></div>
                  </>
                )
                }



              </>
            )

          })
          }

        </div>


        {/* Game Rows */}
        <div className="bookmaker-rows">

          {data.section.map((item, idx) => {

            const getOdd = (otype, name) => {
              return item?.odds?.find(
                (o) => o?.otype === otype && o?.oname === name
              );
            };

            const backOdds = [
              getOdd("back", "back3"),
              getOdd("back", "back2"),
              getOdd("back", "back1"),
            ].filter(Boolean);

            const layOdds = [
              getOdd("lay", "lay1"),
              getOdd("lay", "lay2"),
              getOdd("lay", "lay3"),
            ].filter(Boolean);

            const maxColumns = Math.max(backOdds.length, layOdds.length, 1);

            const isSuspended =
              item?.gstatus?.length > 0 &&
              !["ACTIVE"].includes(item?.gstatus);

            const profitLoss =
              spotsData?.sdata?.find(
                (spot) =>
                  String(spot?.sid) === String(item?.sid)
              )?.amount ?? 0;

            const newAmt = Number(
              (
                item?.sid === selectedBet?.bet?.sid
                  ? (selectedBet?.odds?.otype === "lay" ? -1 : 1) *
                  ((stake * parseFloat(selectedBet?.odds?.odds)) / 100)
                  : (selectedBet?.odds?.otype === "lay" ? 1 : -1) *
                  stake
              ).toFixed(2)
            );

            const latestAmount = profitLoss + newAmt;

            return (
              <React.Fragment key={idx}>

                <div
                  className="bookmaker-row"
                  style={{
                    "--odds-count": maxColumns,
                  }}
                >

                  <div className="bookmaker-name">
                    <span>{item.nat}</span>

                    <div className="market-nation-book">
                      {spotsData?.sdata && (
                        <span
                          className={`market-book ${profitLoss >= 0 ? "text-success" : "text-danger"
                            }`}
                        >
                          {Number(profitLoss)
                            .toFixed(3)
                            .replace(/\.?0+$/, "")}
                        </span>
                      )}

                      {stake &&
                        selectedBet?.odds?.odds &&
                        (
                          isCasino
                            ? selectedBet?.data?.gtype === data?.gtype
                            : selectedBet?.data?.mid === data?.mid
                        ) ? (
                        <span
                          className={`market-live-book d-none d-xl-block ${latestAmount >= 0
                            ? "text-success"
                            : "text-danger"
                            }`}
                        >
                          {formatNumber(latestAmount)}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* ODDS AREA */}
                  <div className={`bookmaker-odds-area ${isSuspended ? "is-suspended" : ""}`}>

                    {/* {isSuspended ? (
                      <div className="bookmaker-suspended-wrapper">
                        <div className="bookmaker-suspended-overlay">
                          <b>{item.gstatus}</b>
                        </div>
                      </div>
                    ) : (
                      <> */}
                    {/* BACK ODDS */}
                    {backOdds.map((odd, oddIndex) => (
                      <div
                        key={`back-${oddIndex}`}
                        className={`bookmaker-odd-cell bookmaker-back-cell ${blinkCells[`${idx}-back-${oddIndex}`]
                          ? "bet-blink"
                          : ""
                          }`}
                        onClick={() =>
                          onSelect(item, odd, data)
                        }
                      >
                        {isInvalidOdd(odd) ? (
                          <div className="market-odd market-empty-odd">
                            —
                          </div>
                        ) : (
                          <>
                            <div className="market-odd">
                              {odd.odds}
                            </div>

                            <div className="market-volume">
                              {formatShortAmount(odd?.size)}
                            </div>
                          </>
                        )}
                      </div>
                    ))}

                    {/* LAY ODDS */}
                    {layOdds.map((odd, oddIndex) => (
                      <div
                        key={`lay-${oddIndex}`}
                        className={`bookmaker-odd-cell bookmaker-lay-cell ${blinkCells[`${idx}-lay-${oddIndex}`]
                          ? "bet-blink"
                          : ""
                          }`}
                        onClick={() =>
                          onSelect(item, odd, data)
                        }
                      >
                        {isInvalidOdd(odd) ? (
                          <div className="market-odd market-empty-odd">
                            —
                          </div>
                        ) : (
                          <>
                            <div className="market-odd">
                              {odd.odds}
                            </div>

                            <div className="market-volume">
                              {formatShortAmount(odd?.size)}
                            </div>
                          </>
                        )}
                      </div>
                    ))}

                    {isSuspended && (
                      <div className="bookmaker-suspended-overlay">
                        <b>{item.gstatus}</b>
                      </div>
                    )}
                    {/* </> */}
                    {/* ) */}
                    {/* } */}
                  </div>
                </div>


                {/* Item Remark */}
                {item?.rem && (
                  <div className="bookmaker-item-remark">
                    <marquee scrollamount="3">
                      {item.rem}
                    </marquee>
                  </div>
                )}

              </React.Fragment>
            );
          })}

        </div>


        {/* Main Remark */}
        {data?.rem && (
          <div className="bookmaker-remark">
            <marquee scrollamount="3">
              {data.rem}
            </marquee>
          </div>
        )}

      </div>

      <div className="mobile-bookmaker-view">

        {data?.section?.map((item, idx) => {

          const getOdd = (otype, name) => {
            if (!item?.odds) return undefined;

            return item.odds.find(
              (o) =>
                o.otype === otype &&
                o.oname === name
            );
          };

          const back = getOdd("back", "back1");
          const lay = getOdd("lay", "lay1");

          const isSuspended =
            item?.gstatus?.length > 0 &&
            !["ACTIVE"].includes(item?.gstatus);

          const profitLoss =
            spotsData?.sdata?.find(
              (spot) =>
                String(spot?.sid) === String(item?.sid)
            )?.amount ?? 0;

          const newAmt = Number(
            (
              item?.sid === selectedBet?.bet?.sid
                ? (
                  selectedBet?.odds?.otype === "lay"
                    ? -1
                    : 1
                ) *
                ((stake * parseFloat(selectedBet?.odds?.odds)) / 100)
                : (
                  selectedBet?.odds?.otype === "lay"
                    ? 1
                    : -1
                ) * stake
            ).toFixed(2)
          );

          const latestAmount = profitLoss + newAmt;

          return (
            <div
              className="mobile-bookmaker-row"
              key={idx}
            >

              <div className="mobile-bookmaker-name">

                <span>
                  {item?.nat}
                </span>

                <div className="mobile-bookmaker-profit">

                  {spotsData?.sdata && (
                    <span
                      className={
                        profitLoss >= 0
                          ? "text-success"
                          : "text-danger"
                      }
                    >
                      {Number(profitLoss)
                        .toFixed(3)
                        .replace(/\.?0+$/, "")}
                    </span>
                  )}

                  {!isCasino &&
                    stake &&
                    selectedBet?.odds?.odds &&
                    selectedBet?.data?.mid === data?.mid && (
                      <span
                        className={latestAmount >= 0 ? "text-success" : "text-danger"}
                      >
                        {formatNumber(latestAmount)}
                      </span>
                    )}

                </div>

              </div>



              <div className="mobile-bookmaker-odds">
                {(
                  isCasino
                    ? [
                      { type: "back", name: "back1", colorClass: "mobile-back-1" },
                      { type: "lay", name: "lay1", colorClass: "mobile-lay-1" },
                    ]
                    : [
                      { type: "back", name: "back3", colorClass: "mobile-back-3" },
                      { type: "back", name: "back2", colorClass: "mobile-back-2" },
                      { type: "back", name: "back1", colorClass: "mobile-back-1" },
                      { type: "lay", name: "lay1", colorClass: "mobile-lay-1" },
                      { type: "lay", name: "lay2", colorClass: "mobile-lay-2" },
                      { type: "lay", name: "lay3", colorClass: "mobile-lay-3" },
                    ]
                ).map(({ type, name, colorClass }, oddIndex) => {
                  const odd = getOdd(type, name);

                  return (
                    <div
                      key={`${type}-${name}`}
                      className={`mobile-bookmaker-box ${colorClass} ${blinkCells[`${idx}-${type}-${oddIndex % 3}`]
                        ? "bet-blink"
                        : ""
                        }`}
                      onClick={() => {
                        if (!isSuspended && !isInvalidOdd(odd)) {
                          onSelect(item, odd, data);
                        }
                      }}
                    >
                      <div
                        className={`mobile-bookmaker-odd ${isInvalidOdd(odd) ? "market-empty-odd" : ""
                          }`}
                      >
                        {isInvalidOdd(odd) ? "—" : odd.odds}
                      </div>

                      <div className="mobile-bookmaker-volume">
                        {isInvalidOdd(odd) ? "" : formatShortAmount(odd?.size)}
                      </div>
                    </div>
                  );
                })}

                {isSuspended && (
                  <div className="mobile-bookmaker-suspended">
                    {item?.gstatus}
                  </div>
                )}
              </div>

              {/* ITEM REMARK */}
              {item?.rem && (
                <div className="mobile-bookmaker-remark">
                  <marquee scrollamount="3">
                    {item.rem}
                  </marquee>
                </div>
              )}

            </div>
          );
        })}


        {/* MAIN REMARK */}
        {data?.rem && (
          <div className="mobile-bookmaker-main-remark">
            <marquee scrollamount="3">
              {data.rem}
            </marquee>
          </div>
        )}

      </div>

    </div>
  );
};

export default BookmakerTable;