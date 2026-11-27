import React from "react";
import "./Lucky7.css";
import BetLock from "./BetLock";

const Lucky7 = ({ data, onSelect, bookBet }) => {
  const sub = data?.sub || [];


  const getOption = (name) => {
    const item = sub.find((item) => item.nat === name);

    if (!item) {
      return {
        profitLoss: undefined,
      };
    }

    const bets = (bookBet?.bets || []).filter(
      (bet) => bet.sectionId == item?.sid
    );

    const profitLoss =
      bets.length > 0
        ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0)
        : undefined;

    return {
      ...item,
      profitLoss,
    };
  };

  /* =========================================================
     HELPERS
  ========================================================= */

  const isSuspended = (name) =>
    getOption(name)?.gstatus === "SUSPENDED";

  const getOdds = (name) => getOption(name)?.b ?? 0;

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  /* =========================================================
     CARD LIST
  ========================================================= */

  const cardList = [
    "1",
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

  /* =========================================================
     BET HANDLER
  ========================================================= */

  const handleBet = (name) => {
    const option = getOption(name);

    if (option?.gstatus === "SUSPENDED") return;

    onSelect(
      {
        ...option,
        otype: "back",
      },
      data
    );
  };

  /* =========================================================
     LOCK
  ========================================================= */

  const renderLock = () => (
    <div className="lucky7-lock">
      <BetLock content={<div className="lock-img" />} />
    </div>
  );

  /* =========================================================
     P&L
  ========================================================= */

  const renderProfitLoss = (name) => {
    const option = getOption(name);

    if (option?.profitLoss === undefined) {
      return null;
    }

    return (
      <span
        className={`lucky7-profit ${option.profitLoss >= 0
          ? "text-success"
          : "text-danger"
          }`}
      >
        {formatProfitLoss(option.profitLoss)}
      </span>
    );
  };

  /* =========================================================
     TOP MARKET
     
     LOW CARD | 7 CARD | HIGH CARD
  ========================================================= */

  const renderTopSection = () => {
    const low = getOption("Low Card");
    const high = getOption("High Card");

    const isLowSuspended = low?.gstatus === "SUSPENDED";
    const isHighSuspended = high?.gstatus === "SUSPENDED";

    const lowCardBet =
      Math.abs(low?.profitLoss || 0) > 0;

    const highCardBet =
      Math.abs(high?.profitLoss || 0) > 0;

    return (
      <div className="lucky7-top">

        {/* =================================================
            LOW CARD
        ================================================= */}

        <div className="lucky7-top-market lucky7-low">

          <div className="lucky7-top-odds">
            {getOdds("Low Card")}
          </div>

          <div
            className={`lucky7-top-bet ${isLowSuspended ? "lucky7-suspended" : ""
              }`}
            onClick={() => {
              if (lowCardBet || isLowSuspended) return;

              onSelect(
                {
                  ...low,
                  otype: "back",
                },
                data
              );
            }}
          >
            <span className="lucky7-top-label">
              LOW CARD
            </span>

            {isLowSuspended && renderLock()}

            {renderProfitLoss("Low Card")}
          </div>
        </div>

        {/* =================================================
            CENTER CARD
        ================================================= */}

        <div className="lucky7-center-card">
          <img
            src="/v91/static/front/img/cards/7.png"
            alt="7"
          />
        </div>

        {/* =================================================
            HIGH CARD
        ================================================= */}

        <div className="lucky7-top-market lucky7-high">

          <div className="lucky7-top-odds">
            {getOdds("High Card")}
          </div>

          <div
            className={`lucky7-top-bet ${isHighSuspended ? "lucky7-suspended" : ""
              }`}
            onClick={() => {
              if (highCardBet || isHighSuspended) return;

              onSelect(
                {
                  ...high,
                  otype: "back",
                },
                data
              );
            }}
          >
            <span className="lucky7-top-label">
              HIGH CARD
            </span>

            {isHighSuspended && renderLock()}

            {renderProfitLoss("High Card")}
          </div>
        </div>

      </div>
    );
  };

  /* =========================================================
     EVEN / ODD
     RED / BLACK
     
     FOUR BOXES
  ========================================================= */

  const renderEvenOddColorSection = () => {
    const markets = [
      {
        name: "Even",
        content: "Even",
      },
      {
        name: "Odd",
        content: "Odd",
      },
      {
        name: "Red",
        content: (
          <span className="lucky7-color-icons card-red">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png"
              alt="Heart"
            />
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png"
              alt="Diamond"
            />
          </span>
        ),
      },
      {
        name: "Black",
        content: (
          <span className="lucky7-color-icons card-black">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png"
              alt="Spade"
            />
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png"
              alt="Club"
            />
          </span>
        ),
      },
    ];

    return (
      <div className="lucky7-market-row">

        {markets.map((market) => {
          const suspended = isSuspended(market.name);

          return (
            <div
              className={`lucky7-market-box ${suspended ? "lucky7-suspended" : ""
                }`}
              key={market.name}
              onClick={() => handleBet(market.name)}
            >

              <div className="lucky7-market-odds">
                {getOdds(market.name)}
              </div>

              <div className="lucky7-market-bet">

                {typeof market.content === "string" ? (
                  <span className="lucky7-market-label">
                    {market.content}
                  </span>
                ) : (
                  market.content
                )}

              </div>

              {suspended && renderLock()}

              {renderProfitLoss(market.name)}
            </div>
          );
        })}

      </div>
    );
  };


  const renderCardGroups = () => {
    const groups = [
      ["A", "2", "3"],
      ["4", "5", "6"],
      ["8", "9", "10"],
      ["J", "Q", "K"],
    ];

    return (
      <div className="lucky7-groups">

        {groups.map((group, index) => {
          const nat = `Line ${index + 1}`;
          const option = getOption(nat);
          const suspended = option?.gstatus === "SUSPENDED";

          return (
            <div
              className={`lucky7-group-box ${suspended ? "lucky7-suspended" : ""
                }`}
              key={nat}
              onClick={() => handleBet(nat)}
            >

              <div className="lucky7-group-odds">
                {getOdds(nat)}
              </div>

              <div className="lucky7-group-cards">

                {group.map((card) => (
                  <img
                    key={card}
                    src={`/v91/static/front/img/cards/${card}.png`}
                    alt={`Card ${card}`}
                    className="lucky7-group-card"
                  />
                ))}

              </div>

              {suspended && renderLock()}

              {renderProfitLoss(nat)}

            </div>
          );
        })}

      </div>
    );
  };

  const renderAllCards = () => {
    const nat = "Card 1";
    const odds = getOdds(nat);

    return (
      <div className="lucky7-all-cards-section">

        <div className="lucky7-all-cards-odds">
          {odds}
        </div>

        <div className="lucky7-all-cards">

          {cardList.map((card) => {
            const optionName = `Card ${card}`;
            const option = getOption(optionName);

            const suspended =
              option?.gstatus === "SUSPENDED";

            const imageCard =
              card === "1" ? "A" : card;

            return (
              <div
                className={`lucky7-single-card ${suspended ? "lucky7-suspended" : ""
                  }`}
                key={card}
                onClick={() => handleBet(optionName)}
              >

                <img
                  src={`/v91/static/front/img/cards/${imageCard}.png`}
                  alt={`Card ${card}`}
                />

                {suspended && renderLock()}

                {option?.profitLoss !== undefined && (
                  <span
                    className={`lucky7-card-profit ${option.profitLoss >= 0
                      ? "text-success"
                      : "text-danger"
                      }`}
                  >
                    {formatProfitLoss(
                      option.profitLoss
                    )}
                  </span>
                )}

              </div>
            );
          })}

        </div>

      </div>
    );
  };


  const renderMobileLayout = () => {
    const markets = [
      {
        name: "Even",
        content: "Even",
      },
      {
        name: "Odd",
        content: "Odd",
      },
      {
        name: "Red",
        content: (
          <span className="lucky7-color-icons card-red">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png"
              alt="Heart"
            />
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png"
              alt="Diamond"
            />
          </span>
        ),
      },
      {
        name: "Black",
        content: (
          <span className="lucky7-color-icons card-black">
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png"
              alt="Spade"
            />
            <img
              src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png"
              alt="Club"
            />
          </span>
        ),
      },
    ];

    const mobileGroups = [
      ["A", "2", "3"],
      ["4", "5", "6"],
      ["8", "9", "10"],
      ["J", "Q", "K"],
    ];

    return (
      <div className="lucky7-mobile-layout">

        {/* =====================================================
          1. LOW | 7 | HIGH
      ===================================================== */}

        <div className="lucky7-mobile-top-row">

          {/* LOW CARD */}
          <div className="lucky7-top-market lucky7-low">
            <div className="lucky7-top-odds">
              {getOdds("Low Card")}
            </div>

            <div
              className={`lucky7-top-bet ${isSuspended("Low Card")
                ? "lucky7-suspended"
                : ""
                }`}
              onClick={() => {
                if (isSuspended("Low Card")) return;

                onSelect(
                  {
                    ...getOption("Low Card"),
                    otype: "back",
                  },
                  data
                );
              }}
            >
              <span className="lucky7-top-label">
                LOW CARD
              </span>

              {isSuspended("Low Card") && renderLock()}

              {/* PROFIT / LOSS */}
              {renderProfitLoss("Low Card")}
            </div>
          </div>


          {/* 7 CARD */}
          <div className="lucky7-center-card">
            <img
              src="/v91/static/front/img/cards/7.png"
              alt="7"
            />
          </div>


          {/* HIGH CARD */}
          <div className="lucky7-top-market lucky7-high">
            <div className="lucky7-top-odds">
              {getOdds("High Card")}
            </div>

            <div
              className={`lucky7-top-bet ${isSuspended("High Card")
                ? "lucky7-suspended"
                : ""
                }`}
              onClick={() => {
                if (isSuspended("High Card")) return;

                onSelect(
                  {
                    ...getOption("High Card"),
                    otype: "back",
                  },
                  data
                );
              }}
            >
              <span className="lucky7-top-label">
                HIGH CARD
              </span>

              {isSuspended("High Card") && renderLock()}

              {/* PROFIT / LOSS */}
              {renderProfitLoss("High Card")}
            </div>
          </div>

        </div>


        {/* =====================================================
          2. EVEN | ODD | RED | BLACK
      ===================================================== */}

        <div className="lucky7-mobile-market-row">

          {markets.map((market) => {
            const suspended = isSuspended(market.name);

            return (
              <div
                key={market.name}
                className={`lucky7-market-box ${suspended ? "lucky7-suspended" : ""
                  }`}
                onClick={() => handleBet(market.name)}
              >

                <div className="lucky7-market-odds">
                  {getOdds(market.name)}
                </div>

                <div className="lucky7-market-bet">

                  {typeof market.content === "string" ? (
                    <span className="lucky7-market-label">
                      {market.content}
                    </span>
                  ) : (
                    market.content
                  )}

                </div>

                {suspended && renderLock()}

                {/* PROFIT / LOSS */}
                {renderProfitLoss(market.name)}

              </div>
            );
          })}

        </div>


        {/* =====================================================
          3. GROUPS
          2 BOXES | 2 BOXES
      ===================================================== */}

        <div className="lucky7-mobile-groups">

          {mobileGroups.map((group, index) => {
            const nat = `Line ${index + 1}`;
            const option = getOption(nat);
            const suspended =
              option?.gstatus === "SUSPENDED";

            return (
              <div
                key={nat}
                className={`lucky7-group-box ${suspended ? "lucky7-suspended" : ""
                  }`}
                onClick={() => handleBet(nat)}
              >

                <div className="lucky7-group-odds">
                  {getOdds(nat)}
                </div>

                <div className="lucky7-group-cards">
                  {group.map((card) => (
                    <img
                      key={card}
                      src={`/v91/static/front/img/cards/${card}.png`}
                      alt={`Card ${card}`}
                      className="lucky7-group-card"
                    />
                  ))}
                </div>

                {suspended && renderLock()}

                {/* PROFIT / LOSS */}
                {renderProfitLoss(nat)}

              </div>
            );
          })}

        </div>





        <div className="lucky7-mobile-all-cards-section">
          <div className="lucky7-all-cards-odds">
            {getOdds("Card 1")}
          </div>

          <div
            className={`lucky7-mobile-all-cards ${cardList.some((card) => {
              const option = getOption(`Card ${card}`);
              return option?.profitLoss !== undefined &&
                option?.profitLoss !== null;
            })
                ? "lucky7-has-profit"
                : ""
              }`}
          >
            {cardList.map((card) => {
              const optionName = `Card ${card}`;
              const option = getOption(optionName);
              const suspended = option?.gstatus === "SUSPENDED";
              const imageCard = card === "1" ? "A" : card;

              return (
                <div
                  key={card}
                  className={`lucky7-single-card ${suspended ? "lucky7-suspended" : ""
                    }`}
                  onClick={() => handleBet(optionName)}
                >
                  <img
                    src={`/v91/static/front/img/cards/${imageCard}.png`}
                    alt={`Card ${card}`}
                  />

                  {suspended && renderLock()}

                  {option?.profitLoss !== undefined &&
                    option?.profitLoss !== null && (
                      <span
                        className={`lucky7-card-profit ${option.profitLoss >= 0
                            ? "text-success"
                            : "text-danger"
                          }`}
                      >
                        {formatProfitLoss(option.profitLoss)}
                      </span>
                    )}
                </div>
              );
            })}
          </div>
        </div>


      </div>
    );
  };


  return (
    <div
      className="lucky7-container"
      style={{ marginTop: "5px" }}
    >

      {/* =====================================================
        DESKTOP
        DON'T CHANGE DESKTOP LOGIC
    ===================================================== */}

      <div className="lucky7-desktop-layout">

        <div className="lucky7-main-row">
          {renderTopSection()}
          {renderEvenOddColorSection()}
        </div>

        <div className="lucky7-section lucky7-cards-section">
          {renderCardGroups()}
        </div>

        <div className="lucky7-section">
          {renderAllCards()}
        </div>

      </div>


      {/* =====================================================
        MOBILE
    ===================================================== */}

      {renderMobileLayout()}

    </div>
  );
};

export default Lucky7;