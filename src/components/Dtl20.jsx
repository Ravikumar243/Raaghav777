import React, { useState } from "react";
import "./Dtl20.css";
import BetLock from "./BetLock";

const Dtl20 = ({ onSelect, data, bookBet }) => {
  const [activeTab, setActiveTab] = useState("Dragon");

  const tableHeaders = ["", "Dragon", "Tiger", "Lion"];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getSubValue = (nat) => data?.sub?.find((item) => item.nat === nat);
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  const renderCell = (nat) => {
    const item = getSubValue(nat);
    const isSuspended = item?.gstatus === "SUSPENDED";
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0) : undefined;

    return (
      <td
        className="bg-primary text-black position-relative responsive-w-20 cursor-pointer p-0"
        onClick={() => onSelect({ ...item, otype: "back" }, data)}
      >
        {isSuspended && <BetLock content={<div className="lock-img" />} />}
        <div className="common-casino-nation-detail ">
          <span className="mx-auto">{item?.b ?? "0"}</span>
          {profitLoss !== undefined && (
            <span
              className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                } market-book casino-nation-book mx-auto`}
            >
              {formatProfitLoss(profitLoss)}
            </span>
          )}
        </div>
      </td>
    );
  };

  const staticRows = [
    { label: "Winner", nats: ["Winner D", "Winner T", "Winner L"] },
    {
      label: (
        <div className="dtl20-suit-label">
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png"
            alt="Spade"
          />
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png"
            alt="Club"
          />
        </div>
      ),
      nats: ["Black D", "Black T", "Black L"],
    },
    {
      label: (
        <div className="dtl20-suit-label">
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png"
            alt="Heart"
          />
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png"
            alt="Diamond"
          />
        </div>
      ),
      nats: ["Red D", "Red T", "Red L"],
    },
    { label: "Odd", nats: ["Odd D", "Odd T", "Odd L"] },
    { label: "Even", nats: ["Even D", "Even T", "Even L"] },
  ];

  const cardRows = [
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
  const leftCards = cardRows.slice(0, 4);
  const rightCards = cardRows.slice(4);

  const renderDivCell = (nat) => {
    const item = getSubValue(nat);

    const isSuspended = item?.gstatus === "SUSPENDED";

    const bets = (bookBet?.bets || []).filter(
      (bet) => bet.sectionId == item?.sid
    );

    const profitLoss =
      bets.length > 0
        ? bets.reduce(
          (sum, bet) => sum - Number(bet.amount),
          0
        )
        : undefined;

    return (
      <div
        className={`dtl20-bet-cell ${isSuspended ? "dtl20-cell-suspended" : ""
          }`}
        onClick={() => {
          if (isSuspended) return;

          onSelect(
            {
              ...item,
              otype: "back",
            },
            data
          );
        }}
      >
        <span className="dtl20-bet-odds">
          {item?.b ?? "0"}
        </span>

        {profitLoss !== undefined && (
          <span
            className={`${profitLoss >= 0
              ? "text-success"
              : "text-danger"
              } market-book casino-nation-book`}
          >
            {formatProfitLoss(profitLoss)}
          </span>
        )}

        {isSuspended && (
          <div className="dtl20-lock">
            <BetLock
              content={<div className="lock-img" />}
            />
          </div>
        )}
      </div>
    );
  };

  const renderMobileCell = (nat) => {
    const item = getSubValue(nat);
    const isSuspended = item?.gstatus === "SUSPENDED";

    const bets = (bookBet?.bets || []).filter(
      (bet) => bet.sectionId == item?.sid
    );

    const profitLoss =
      bets.length > 0
        ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0)
        : undefined;

    return (
      <div
        className={`dtl20-mobile-bet ${isSuspended ? "dtl20-mobile-suspended" : ""
          }`}
        onClick={() => {
          if (isSuspended) return;

          onSelect(
            {
              ...item,
              otype: "back",
            },
            data
          );
        }}
      >
        <span className="dtl20-mobile-odds">
          {item?.b ?? "0"}
        </span>

        {profitLoss !== undefined && (
          <span
            className={`dtl20-mobile-book ${profitLoss >= 0 ? "text-success" : "text-danger"
              }`}
          >
            {formatProfitLoss(profitLoss)}
          </span>
        )}

        {isSuspended && (
          <div className="dtl20-mobile-lock">
            <BetLock content={<div className="lock-img" />} />
          </div>
        )}
      </div>
    );
  };

  const renderDesktopCardRow = (card) => {
    return (
      <div className="dtl20-grid-row" key={card}>

        {/* CARD */}
        <div className="dtl20-grid-label dtl20-card-label">
          <img
            src={`/v91/static/front/img/cards/${card}.png`}
            alt={`Card ${card}`}
            className="dtl20-desktop-card"
          />
        </div>

        {["Dragon", "Tiger", "Lion"].map((type) => (
          <div key={`${type}-${card}`}>
            {renderDivCell(`${type} ${card}`)}
          </div>
        ))}

      </div>
    );
  };


  const renderCardRow = (card) => (
    <tr key={card}>
      <td className="responsive-w-40">
        <img
          src={`/v91/static/front/img/cards/${card}.png`}
          alt={`Card ${card}`}
          width={30}
          className="table-card-img"
        />
      </td>
      {["Dragon", "Tiger", "Lion"].map((type) => renderCell(`${type} ${card}`))}
    </tr>
  );

  const renderHeader = () => (
    <thead>
      <tr>
        {tableHeaders.map((header, idx) => (
          <th
            key={idx}
            className={`${idx !== 0
              ? "bg-primary text-white responsive-w-20"
              : "responsive-w-40"
              }`}
            style={{ padding: "2px" }}
          >
            {header}
          </th>
        ))}
      </tr>
    </thead>
  );

  const renderStaticRows = () =>
    staticRows.map((row, idx) => (
      <tr key={idx}>
        <td className="responsive-w-40">{row.label}</td>
        {row.nats.map((nat) => renderCell(nat))}
      </tr>
    ));


  const renderMobileTable = () => {
    const tabIndex =
      activeTab === "Dragon"
        ? 0
        : activeTab === "Tiger"
          ? 1
          : 2;

    const renderMobilePart = (cards, showStaticRows = false) => (
      <div className="dtl20-mobile-part">

        
        {/* <div className="dtl20-mobile-header">
          <div></div>
          <div>{activeTab}</div>
        </div> */}

        {/* Static Rows */}
        {showStaticRows &&
          staticRows.map((row, index) => (
            <div className="dtl20-mobile-row" key={index}>
              <div className="dtl20-mobile-label">
                {row.label}
              </div>

              {renderMobileCell(row.nats[tabIndex])}
            </div>
          ))}

        {/* Cards */}
        {cards.map((card) => (
          <div className="dtl20-mobile-row" key={card}>
            <div className="dtl20-mobile-label dtl20-mobile-card">
              <img
                src={`/v91/static/front/img/cards/${card}.png`}
                alt={`Card ${card}`}
              />
            </div>

            {renderMobileCell(`${activeTab} ${card}`)}
          </div>
        ))}
      </div>
    );

    return (
      <div className="dtl20-mobile-tables">
        {renderMobilePart(leftCards, true)}
        {renderMobilePart(rightCards, false)}
      </div>
    );
  };

  return (
    <div className="dtl20 bg-table" style={{ marginTop: "5px" }}>

      <div className="d-none d-lg-flex dtl20-desktop-container">

        {/* LEFT PANEL */}
        <div className="dtl20-grid-panel">

          {/* Header */}
          <div className="dtl20-grid-row dtl20-grid-header">
            <div className="dtl20-grid-label"></div>

            {["D", "T", "L"].map((type) => (
              <div key={type} className="dtl20-grid-header-cell">
                {type}
              </div>
            ))}
          </div>

          {/* Static Rows */}
          {staticRows.map((row, index) => (
            <div className="dtl20-grid-row" key={index}>

              <div className="dtl20-grid-label">
                {row.label}
              </div>

              {row.nats.map((nat) => (
                <div key={nat}>
                  {renderDivCell(nat)}
                </div>
              ))}

            </div>
          ))}

          {/* A */}
          {renderDesktopCardRow("A")}

          {/* 2 */}
          {renderDesktopCardRow("2")}

          {/* 3 */}
          {renderDesktopCardRow("3")}

          {/* 4 */}
          {renderDesktopCardRow("4")}

        </div>


        {/* RIGHT PANEL */}
        <div className="dtl20-grid-panel">

          {/* Header */}
          <div className="dtl20-grid-row dtl20-grid-header">
            <div className="dtl20-grid-label"></div>

            {["D", "T", "L"].map((type) => (
              <div key={type} className="dtl20-grid-header-cell">
                {type}
              </div>
            ))}
          </div>

          {/* 5 - K */}
          {rightCards.map((card) => renderDesktopCardRow(card))}

        </div>

      </div>

      {/* Medium screen (md) with tabs */}
      {/* =========================================================
    MOBILE
========================================================= */}
      <div className="d-block d-lg-none">

        {/* Tabs */}
        <ul className="nav nav-tabs nav-pills dtl20-nav-pills">
          {["Dragon", "Tiger", "Lion"].map((tab) => (
            <li key={tab} className="nav-item">
              <button
                className={`nav-link ${activeTab === tab ? "active" : ""
                  }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile div layout */}
        <div className="dtl20-mobile-wrapper">
          {renderMobileTable()}
        </div>

      </div>
    </div>
  );
};

export default Dtl20;
