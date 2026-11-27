import React from "react";
import "./card32eu.css";
import BetLock from "./BetLock";

const Card32eu = ({ data, onSelect, bookBet }) => {
  const sub = data?.sub || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getByName = (name) => {
    const item = sub.find((item) => item.nat === name);
    if (!item) return { profitLoss: undefined };

    const bets = bookBet?.bets || [];

    const playersGroup = ["Player 8", "Player 9", "Player 10", "Player 11"];

    if (playersGroup.includes(name)) {
      let totalPL = 0;
      let hasBetsInGroup = false;

      for (const bet of bets) {
        const betItem = sub.find((s) => s.sid === bet.sectionId);
        if (!betItem) continue;

        if (playersGroup.includes(betItem.nat)) {
          hasBetsInGroup = true;
          const betAmount = Number(bet.amount);
          const betOdds = parseFloat(bet.odds || bet.uRate || 0);

          if (betItem.nat === name) {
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

      const profitLoss = hasBetsInGroup ? totalPL : undefined;
      return { ...item, profitLoss };
    } else if (
      name === "Any Three Card Black" ||
      name === "Any Three Card Red" ||
      name === "Two Black Two Red"
    ) {
      const matchingBets = bets.filter((bet) => bet.sectionId == item?.sid);
      if (matchingBets.length > 0) {
        const profitLoss = matchingBets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0);
        return { ...item, profitLoss };
      } else {
        return { ...item, profitLoss: undefined };
      }
    } else {
      const matchingBets = bets.filter((bet) => bet.sectionId == item?.sid);
      if (matchingBets.length > 0) {
        const totalExposure = matchingBets.reduce((sum, bet) => sum - Number(bet.amount), 0);
        return { ...item, profitLoss: totalExposure };
      } else {
        return { ...item, profitLoss: undefined };
      }
    }
  };
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  const renderStatus = (item, value) => (
    <>
      {item?.gstatus === "SUSPENDED" && (
        <BetLock content={<div className="lock-img" />} />
      )}
      {value}
    </>
  );

  const renderBetBox = (item, type = "back") => {
    const value = type === "back" ? item?.b : item?.l;

    return (
      <div
        className={`teen33-bet-box ${type === "back"
          ? "teen33-back-box"
          : "teen33-lay-box"
          }`}
        onClick={() =>
          onSelect(
            {
              ...item,
              otype: type,
            },
            data
          )
        }
      >
        {item?.gstatus === "SUSPENDED" && (
          <div className="teen33-suspended">
            <BetLock content={<div className="lock-img" />} />
          </div>
        )}

        <span>{value || 0}</span>
      </div>
    );
  };


  const renderRow = (label, item, showProfitLoss = true) => (
    <div className="teen33-market-row">

      {/* NAME */}
      <div className="teen33-market-name">
        <span>{label}</span>

        {showProfitLoss &&
          item?.profitLoss !== undefined && (
            <span
              className={`${item.profitLoss >= 0
                ? "text-success"
                : "text-danger"
                } market-book casino-nation-book`}
            >
              {formatProfitLoss(item.profitLoss)}
            </span>
          )}
      </div>

      {/* BACK */}
      {renderBetBox(item, "back")}

      {/* LAY */}
      {renderBetBox(item, "lay")}
    </div>
  );


  const renderSingleBox = (item) => {
    return (
      <div
        className="teen33-single-box"
        onClick={() =>
          onSelect(
            {
              ...item,
              otype: "back",
            },
            data
          )
        }
      >
        {item?.gstatus === "SUSPENDED" && (
          <div className="teen33-suspended">
            <BetLock content={<div className="lock-img" />} />
          </div>
        )}

        <span>
          {item?.nat?.replace("Single", "").trim()}
        </span>

        {item?.profitLoss !== undefined && (
          <div>
            <span
              className={`${item.profitLoss >= 0
                ? "text-success"
                : "text-danger"
                } market-book`}
            >
              {formatProfitLoss(item.profitLoss)}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="bg-table teen33-container"
      style={{ marginTop: "5px" }}
    >

      {/* =====================================================
        PLAYERS + ODD/EVEN
    ===================================================== */}

      <div className="teen33-main-grid">

        {/* LEFT - PLAYERS */}
        <div className="teen33-section">

          <div className="teen33-header-row">
            <div></div>
            <div>Back</div>
            <div>Lay</div>
          </div>

          {[8, 9, 10, 11].map((p) => {
            const item = getByName(`Player ${p}`);

            return renderRow(
              `Player ${p}`,
              item
            );
          })}
        </div>


        {/* RIGHT - ODD / EVEN */}
        <div className="teen33-section">

          <div className="teen33-header-row">
            <div></div>
            <div>Odd</div>
            <div>Even</div>
          </div>

          {[8, 9, 10, 11].map((p) => {
            const oddItem = getByName(`Player ${p} Odd`);
            const evenItem = getByName(`Player ${p} Even`);

            return (
              <div
                className="teen33-market-row"
                key={p}
              >

                <div className="teen33-market-name">
                  Player {p}
                </div>

                {/* ODD */}
                <div
                  className="teen33-bet-box teen33-back-box"
                  onClick={() =>
                    onSelect(
                      {
                        ...oddItem,
                        otype: "back",
                      },
                      data
                    )
                  }
                >
                  {oddItem?.gstatus === "SUSPENDED" && (
                    <div className="teen33-suspended">
                      <BetLock
                        content={<div className="lock-img" />}
                      />
                    </div>
                  )}

                  <span>{oddItem?.b || 0}</span>

                  {oddItem?.profitLoss !== undefined && (
                    <small
                      className={
                        oddItem.profitLoss >= 0
                          ? "text-success"
                          : "text-danger"
                      }
                    >
                      {formatProfitLoss(
                        oddItem.profitLoss
                      )}
                    </small>
                  )}
                </div>

                {/* EVEN */}
                <div
                  className="teen33-bet-box teen33-back-box"
                  onClick={() =>
                    onSelect(
                      {
                        ...evenItem,
                        otype: "back",
                      },
                      data
                    )
                  }
                >
                  {evenItem?.gstatus === "SUSPENDED" && (
                    <div className="teen33-suspended">
                      <BetLock
                        content={<div className="lock-img" />}
                      />
                    </div>
                  )}

                  <span>{evenItem?.b || 0}</span>

                  {evenItem?.profitLoss !== undefined && (
                    <small
                      className={
                        evenItem.profitLoss >= 0
                          ? "text-success"
                          : "text-danger"
                      }
                    >
                      {formatProfitLoss(
                        evenItem.profitLoss
                      )}
                    </small>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>


      {/* =====================================================
        CARD COMBINATIONS
    ===================================================== */}

      <div className="teen33-main-grid teen33-second-grid">

        {/* LEFT */}
        <div className="teen33-section">

          <div className="teen33-header-row">
            <div></div>
            <div>Back</div>
            <div>Lay</div>
          </div>

          {[
            "Any Three Card Black",
            "Any Three Card Red",
            "Two Black Two Red",
          ].map((label) => {
            const item = getByName(label);

            return renderRow(
              label,
              item
            );
          })}
        </div>


        {/* RIGHT */}
        <div className="teen33-section">

          <div className="teen33-header-row">
            <div></div>
            <div>Back</div>
            <div>Back</div>
          </div>

          {[
            "8 & 9 Total",
            "10 & 11 Total",
          ].map((label) => {
            const item = getByName(label);

            return (
              <div
                className="teen33-market-row teen33-two-total-row"
                key={label}
              >

                <div className="teen33-market-name">
                  {label}
                </div>

                <div
                  className="teen33-bet-box teen33-back-box"
                  onClick={() =>
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                      },
                      data
                    )
                  }
                >
                  {item?.gstatus === "SUSPENDED" && (
                    <div className="teen33-suspended">
                      <BetLock
                        content={<div className="lock-img" />}
                      />
                    </div>
                  )}

                  <span>{item?.b || 0}</span>
                </div>

                <div className="teen33-bet-box teen33-back-box position-relative">
                  {item?.gstatus === "SUSPENDED" && (
                    <div className="teen33-suspended">
                      <BetLock content={<div className="lock-img" />} />
                    </div>
                  )}

                  <span>0</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>


      {/* =====================================================
        SINGLE NUMBERS
    ===================================================== */}

      <div className="teen33-single-section">

        <div className="teen33-single-title">
          {sub
            .filter((item) =>
              item.nat.includes("Single")
            )?.[0]?.b}
        </div>

        <div className="teen33-single-grid">
          {sub
            .filter((item) =>
              item.nat.includes("Single")
            )
            .map((item) =>
              renderSingleBox(
                getByName(item.nat)
              )
            )}
        </div>

      </div>

    </div>
  );
};

export default Card32eu;
