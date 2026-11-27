"use client";
import React, { useEffect, useState } from "react";
import "./RunTable.css";
import CommonTable from "./CommonTable";
import { Link } from "react-router-dom";
import { groupColumnMajor, renderMinMaxBox } from "@/libs/utils";
import Title from "./Title";
import { calculateExposure } from "./casinoExposure";
const formatAmount = (value) => {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  const num = Number(value);

  if (Number.isNaN(num)) {
    return value;
  }

  if (num >= 100000) {
    return `${num / 100000}L`;
  }

  if (num >= 1000) {
    return `${num / 1000}K`;
  }

  return num;
};
const renderBackBox = (label, back, stake, showSuspended, onClick) => (
  <div
    className="odd-even-block"
    onClick={() => {
      if (!showSuspended) {
        onClick();
      }
    }}
    style={{ cursor: showSuspended ? "not-allowed" : "pointer" }}
  >
    {showSuspended && (
      <div className="suspended-box">
        <div className="lock-img" />
      </div>
    )}
    <div className="odd-even-value">{back}</div>
    <div className="odd-even-stake">{formatAmount(stake)}</div>
  </div>
);
const formatProfitLoss = (value) => {
  if (value === undefined || value === null) return "";

  return Number(value)
    .toFixed(3)
    .replace(/\.?0+$/, "");
};
const createRow = (
  label,
  back,
  stake,
  min = "50",
  max = "25K",
  showSuspended,
  onClick,
  profitLoss
) => ({

  " ": (
    <div className="d-flex justify-content-space-between">
      <div className="w-100 table-text-details">
        {label}
        <div className="market-nation-book">
          <span
            className={`${profitLoss >= 0 ? "text-success" : "text-danger"
              } market-book `}
          >
            {formatProfitLoss(profitLoss)}
          </span>
        </div>
      </div>
    </div>
  ),

  Back: renderBackBox(label, back, stake, showSuspended, onClick),
  "": renderMinMaxBox(min, max, false, true),
});

const RunTable = ({ onSelect, data, bookBet }) => {
  const [showSuspended, setShowSuspended] = useState(true);
  const [isPlayerCollapsed, setIsPlayerCollapsed] = useState(false);
  
  const marketResponse = bookBet?.responseDataRaw?.find(
  (item) => String(item?.mid) === String(data?.mid)
);

const getRunExposure = (item) => {
  const runnerData = marketResponse?.sdata?.find(
    (d) => String(d?.sid) === String(item?.sid)
  );

  const runIndex = data?.sub?.findIndex(
    (d) => String(d?.sid) === String(item?.sid)
  );

  const calculatedData = runnerData?.calculable?.find(
    (c) => Number(c?.run) === runIndex
  );

  return (
    calculatedData?.profitLoss ??
    calculateExposure(item, data?.sub, bookBet?.bets)
  );
};

  useEffect(() => {
    let timeoutId;

    const toggleSuspended = () => {
      setShowSuspended((prev) => {
        const next = !prev;
        timeoutId = setTimeout(toggleSuspended, next ? 17000 : 10000);
        return next;
      });
    };

    timeoutId = setTimeout(toggleSuspended, 17000);

    return () => clearTimeout(timeoutId);
  }, []);

  const columns = [" ", "Back", ""];

  const groupedTables = groupColumnMajor(data?.sub);

  const mobileGroups = [];

  for (let i = 0; i < (data?.sub || []).length; i += 2) {
    mobileGroups.push(data.sub.slice(i, i + 2));
  }

  return (
    <>
      <Title label="Runs" className="mt-1 casino-games Goal-Next" collapsible={true}
        isCollapsed={isPlayerCollapsed}
        onToggleCollapse={() =>
          setIsPlayerCollapsed((prev) => !prev)}
      />
      <div className="row row5 run-table-wrapper p-0 m-0">
        {groupedTables?.map((group, index) => {
          const rows = group?.map((item) =>
            createRow(
              item.nat,
              item?.b?.toFixed(2),
              item.max,
              item?.min?.toFixed(2),
              item.max >= 1000
                ? `${Math.floor(item.max / 1000)}K`
                : item.max.toString(),
              item.gstatus === "SUSPENDED",
              () =>
                onSelect(
                  item,
                  {
                    odds: Number(item?.b),
                    size: item?.max,
                    otype: "back",
                  },
                  data
                ),
              getRunExposure(item)
            )
          );

          return (
            <div key={index} className="col-12 col-md-4 px-1 lucky15-table">
              {!isPlayerCollapsed && (
                <CommonTable columns={columns} rows={rows} />
              )}
            </div>
          );
        })}
      </div>
      {/* ================= MOBILE LUCKY15 ================= */}
      <div className="lucky15-mobile-wrapper">
        {mobileGroups.map((group, index) => (
          <div className="lucky15-mobile-row" key={index}>
            {group.map((item) => {
              const profitLoss = getRunExposure(item);

              const isSuspended = item.gstatus === "SUSPENDED";

              return (
                <div className="lucky15-mobile-table" key={item.sid}>

                  {/* RUN NAME */}
                  <div className="lucky15-mobile-name">
                    <span>{item.nat}</span>

                    <span
                      className={
                        profitLoss >= 0
                          ? "text-success market-book"
                          : "text-danger market-book"
                      }
                    >
                      {formatProfitLoss(profitLoss)}
                    </span>
                  </div>

                  {/* BOX + MIN/MAX */}
                  <div className="lucky15-mobile-bottom">

                    {/* BACK BOX */}
                    <div
                      className="lucky15-mobile-back"
                      onClick={() => {
                        if (!isSuspended) {
                          onSelect(
                            item,
                            {
                              odds: Number(item?.b),
                              size: item?.max,
                              otype: "back",
                            },
                            data
                          );
                        }
                      }}
                    >
                      {isSuspended && (
                        <div className="lucky15-mobile-suspended">
                          <div className="lock-img" />
                        </div>
                      )}

                      <div className="lucky15-mobile-odd">
                        {item?.b?.toFixed(2)}
                      </div>

                      <div className="lucky15-mobile-stake">
                        {formatAmount(item.max)}
                      </div>
                    </div>

                    {/* MIN MAX */}
                    <div className="lucky15-mobile-minmax">
                      <span>
                        Min:{item?.min?.toFixed(2)}
                      </span>

                      <span>
                        Max:
                        {item.max >= 1000
                          ? `${Math.floor(item.max / 1000)}K`
                          : item.max}
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
};
export default RunTable;
