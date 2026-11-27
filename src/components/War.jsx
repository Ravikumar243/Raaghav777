"use client";
import React, { useEffect, useState } from "react";
import "./War.css";
import BetLock from "./BetLock"; // Optional if using lock icon

const War = ({ onSelect, data, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const [tab, setTab] = useState(1);
  const getLabel = (base) => {
    switch (base) {
      case "Winner":
        return "Winner";

      case "Black":
        return (
          <div className="casino-nation-name suit-pair">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png"
              alt="Spade"
            />
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png"
              alt="Club"
            />
          </div>
        );

      case "Red":
        return (
          <div className="casino-nation-name suit-pair">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png"
              alt="Heart"
            />
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png"
              alt="Diamond"
            />
          </div>
        );

      case "Odd":
        return "Odd";

      case "Even":
        return "Even";

      case "Spade":
        return (
          <div className="casino-nation-name suit-pair">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png"
              alt="Spade"
            />
          </div>
        );

      case "Heart":
        return (
          <div className="casino-nation-name suit-pair">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png"
              alt="Heart"
            />
          </div>
        );

      case "Club":
        return (
          <div className="casino-nation-name suit-pair">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png"
              alt="Club"
            />
          </div>
        );

      case "Diamond":
        return (
          <div className="casino-nation-name suit-pair">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png"
              alt="Diamond"
            />
          </div>
        );

      default:
        return base;
    }
  };

  // Group rows by label (e.g., Winner, Black, Red, etc.)
  const groupedRows = {};
  data?.sub?.forEach((item) => {
    const [label, col] = item.nat.split(" ");
    if (!groupedRows[label]) groupedRows[label] = [];
    groupedRows[label][parseInt(col) - 1] = item;
  });

  const tableHeaders = [
    "",
    ...Array.from({ length: 6 }, (_, i) => {
      const cards = data?.card?.split(",") || [];
      const card = cards[i]?.trim();

      const isCardBack = card === "1";

      return (
        <img
          key={i}
          src={
            isCardBack
              ? "https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png"
              : `/v91/static/front/img/cards/${card}.jpg`
          }
          alt={`Card ${i + 1}`}
          className="war-card-back"
        />
      );
    }),
  ];

  return (
    <div
      className="table-responsive w-100 dtl20 casino-war p-0  lock-top"
      style={{ marginTop: "5px" }}
    >
      <div className="casino-table-header w-100 d-md-none d-lg-none d-xl-none">
        {tableHeaders?.slice(1).map((header, i) => (
          <div
            key={i}
            className="casino-table-header-inner d-flex max-auto justify-content-center"
          >
            {header}
          </div>
        ))}
      </div>
      <ul
        className="menu-tabs  d-md-none d-lg-none d-xl-none nav nav-tabs"
        role="tablist"
      >
        {" "}
        {[1, 2, 3, 4, 5, 6]?.map((item) => (
          <li className="nav-item" role="presentation" key={item}>
            <button
              type="button"
              id="uncontrolled-tab-example-tab-0"
              role="tab"
              data-rr-ui-event-key={0}
              aria-controls="uncontrolled-tab-example-tabpane-0"
              aria-selected="false"
              className={`nav-link ${item === tab ? "active" : ""}`}
              tabIndex={-1}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
      <div className="d-none d-md-block war-market-container">

        {/* =========================================
      HEADER - CARDS
  ========================================= */}
        <div className="war-market-header">

          <div className="war-market-label-space"></div>

          {tableHeaders.slice(1).map((header, index) => (
            <div
              key={index}
              className="war-card-header"
            >
              {header}
            </div>
          ))}

        </div>


        {/* =========================================
      HEADER - NUMBERS
  ========================================= */}
        <div className="war-market-number-row">

          <div className="war-market-label-space"></div>

          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div
              key={num}
              className="war-card-number"
            >
              {num}
            </div>
          ))}

        </div>


        {/* =========================================
      MARKET ROWS
  ========================================= */}
        <div className="war-market-body">

          {Object.keys(groupedRows).map((key, rowIdx) => (

            <div
              className="war-market-row"
              key={rowIdx}
            >

              {/* =====================================
            LABEL
        ===================================== */}
              <div className="war-market-label">

                {getLabel(key)}

              </div>


              {/* =====================================
            ODDS BOXES
        ===================================== */}
              {Array.from({ length: 6 }, (_, colIdx) => {

                const cellData =
                  groupedRows[key][colIdx];

                const profitLoss =
                  spotsData?.sdata?.find(
                    (item) =>
                      item?.sid === cellData?.sid
                  )?.amount;

                return (
                  <div
                    key={colIdx}
                    className={`war-odds-box ${cellData?.gstatus === "SUSPENDED"
                      ? "war-odds-suspended"
                      : ""
                      }`}
                    onClick={() =>
                      cellData &&
                      onSelect(
                        {
                          ...cellData,
                          otype: "back",
                        },
                        data
                      )
                    }
                  >

                    {/* =================================
                  ODDS
              ================================= */}
                    <div className="war-odds-value">

                      {cellData?.gstatus === "SUSPENDED" ? (
                        <BetLock
                          content={
                            <div className="lock-img" />
                          }
                        />
                      ) : (
                        <span>
                          {parseFloat(
                            cellData?.b || 0
                          ).toFixed(2)}
                        </span>
                      )}

                    </div>


                    {/* =================================
                  PROFIT / LOSS
              ================================= */}
                    {profitLoss !== undefined && (
                      <div className="war-market-book">

                        <span
                          className={
                            profitLoss >= 0
                              ? "text-success"
                              : "text-danger"
                          }
                        >
                          {profitLoss}
                        </span>

                      </div>
                    )}

                  </div>
                );
              })}

            </div>

          ))}

        </div>

      </div>
      <div className="d-md-none war-mobile-market">

        <div className="war-mobile-grid">

          {/* =====================================================
        LEFT SIDE
        WINNER / BLACK / RED / ODD / EVEN
    ===================================================== */}
          <div className="war-mobile-side war-mobile-left">

            {["Winner", "Black", "Red", "Odd", "Even"].map(
              (label, rowIdx) => {

                const cellData = data?.sub?.find((item) =>
                  item?.nat?.endsWith(tab)
                );

                const profitLoss = spotsData?.sdata?.find(
                  (s) => s?.sid === cellData?.sid
                )?.amount;

                return (
                  <div
                    className="war-mobile-row"
                    key={rowIdx}
                  >

                    {/* LABEL */}
                    <div className="war-mobile-label">
                      {getLabel(label)}
                    </div>


                    {/* ODDS */}
                    <div
                      className={`war-mobile-odds ${cellData?.gstatus === "SUSPENDED"
                          ? "war-mobile-odds-suspended"
                          : ""
                        }`}
                      onClick={() =>
                        cellData?.gstatus !== "SUSPENDED" &&
                        onSelect(
                          {
                            ...cellData,
                            otype: "back",
                          },
                          data
                        )
                      }
                    >

                      {cellData?.gstatus === "SUSPENDED" ? (
                        <BetLock
                          content={
                            <div className="lock-img" />
                          }
                        />
                      ) : (
                        <span className="war-mobile-odds-value">
                          {parseFloat(
                            cellData?.b || 0
                          ).toFixed(2)}
                        </span>
                      )}


                      {/* PROFIT / LOSS */}
                      {profitLoss !== undefined && (
                        <div className="war-mobile-book">
                          <span
                            className={
                              profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            }
                          >
                            {profitLoss}
                          </span>
                        </div>
                      )}

                    </div>

                  </div>
                );
              }
            )}

          </div>


          {/* =====================================================
        RIGHT SIDE
        SPADE / CLUB / HEART / DIAMOND
    ===================================================== */}
          <div className="war-mobile-side war-mobile-right">

            {["Spade", "Club", "Heart", "Diamond"].map(
              (label, rowIdx) => {

                const cellData = data?.sub?.find((item) =>
                  item?.nat?.endsWith(tab)
                );

                const profitLoss = spotsData?.sdata?.find(
                  (s) => s?.sid === cellData?.sid
                )?.amount;

                return (
                  <div
                    className="war-mobile-row"
                    key={rowIdx}
                  >

                    {/* LABEL */}
                    <div className="war-mobile-label">
                      {getLabel(label)}
                    </div>


                    {/* ODDS */}
                    <div
                      className={`war-mobile-odds ${cellData?.gstatus === "SUSPENDED"
                          ? "war-mobile-odds-suspended"
                          : ""
                        }`}
                      onClick={() =>
                        cellData?.gstatus !== "SUSPENDED" &&
                        onSelect(
                          {
                            ...cellData,
                            otype: "back",
                          },
                          data
                        )
                      }
                    >

                      {cellData?.gstatus === "SUSPENDED" ? (
                        <BetLock
                          content={
                            <div className="lock-img" />
                          }
                        />
                      ) : (
                        <span className="war-mobile-odds-value">
                          {parseFloat(
                            cellData?.b || 0
                          ).toFixed(2)}
                        </span>
                      )}


                      {/* PROFIT / LOSS */}
                      {profitLoss !== undefined && (
                        <div className="war-mobile-book">
                          <span
                            className={
                              profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            }
                          >
                            {profitLoss}
                          </span>
                        </div>
                      )}

                    </div>

                  </div>
                );
              }
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

export default War;
