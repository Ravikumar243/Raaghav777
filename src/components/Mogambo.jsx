import React from "react";
import BetLock from "./BetLock";
import "./mogambo.css"

const Mogambo = ({ data, onSelect, bookBet }) => {
  if (!data || !Array.isArray(data.sub)) return null;

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const sorted = [...data.sub].sort(
    (a, b) => a.sr - b.sr
  );

  const matchMarkets = sorted.filter(
    (m) => m.subtype === "mogambo"
  );



  const getProfitAndLoss = (targetItem) => {
    if (!targetItem) return undefined;

    const allWinnerBets = (bookBet?.bets || []).filter(
      (bet) =>
        matchMarkets.some(
          (m) =>
            String(m.sid) ===
            String(bet.sectionId)
        )
    );

    if (allWinnerBets.length === 0) {
      return undefined;
    }

    const exposure = allWinnerBets.reduce(
      (sum, bet) => {
        const amount =
          Number(bet.amount) || 0;

        const odds = parseFloat(
          bet.odds ||
          bet.uRate ||
          0
        );

        const isTarget =
          String(bet.sectionId) ===
          String(targetItem.sid);

        const multiplier =
          odds > 10
            ? odds / 100
            : odds - 1;

        if (bet.betType === "back") {
          return (
            sum +
            (isTarget
              ? amount * multiplier
              : -amount)
          );
        } else {
          return (
            sum +
            (isTarget
              ? -amount * multiplier
              : amount)
          );
        }
      },
      0
    );

    return Math.round(exposure);
  };



  const getSingleProfitAndLoss = (item) => {
    if (!item) return undefined;

    const bets = (
      bookBet?.bets || []
    ).filter(
      (bet) =>
        String(bet.sectionId) ===
        String(item.sid)
    );

    if (bets.length === 0) {
      return undefined;
    }

    const pl = bets.reduce(
      (sum, bet) => {
        const amount =
          Number(bet.amount) || 0;

        const odds = parseFloat(
          bet.odds ||
          bet.uRate ||
          0
        );

        const multiplier =
          odds > 10
            ? odds / 100
            : odds - 1;

        const profit =
          bet.betType === "lay"
            ? -amount * multiplier
            : amount * multiplier;

        return sum + profit;
      },
      0
    );

    return Math.round(pl);
  };

  /* =========================================================
     TOTAL MARKET
  ========================================================= */

  const totalMarket = sorted.find(
    (m) => m.subtype === "total"
  );

  /* =========================================================
     SUSPENDED LOCK
  ========================================================= */

  const renderLock = (item) => {
    const isSuspended =
      item?.gstatus === "SUSPENDED";

    if (!isSuspended) {
      return null;
    }

    return (
      <BetLock
        content={<div className="lock-img" />}
      />
    );
  };

  /* =========================================================
     FORMAT PROFIT / LOSS
  ========================================================= */

  const formatProfitLoss = (value) => {
    if (
      value === undefined ||
      value === null
    ) {
      return "";
    }

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  /* =========================================================
     SUSPENDED CLASS
  ========================================================= */

  const getLockClass = (item) =>
    item?.gstatus === "SUSPENDED"
      ? "mogambo-locked"
      : "";



  return (
    <div
      className="casino-table mogambo"
      style={{
        background:
          "var(--app-casino-mogambo-bg)",
        marginTop: "5px",
        padding: "14px 4px",
      }}
    >

      {/* =====================================================
          MOGAMBO / DAGA / TEJA
      ===================================================== */}

      <div className="com-casino-table-box">

        {matchMarkets.map((item) => (
          <table
            key={item.sid}
            className="
              casino-table-poison
              common-table-padding
              com-casino-table-child-box
            "
          >
            <tbody>
              <tr>


                <td>
                  <div className="common-casino-nation-detail">

                    <span className="white-space-nowrap-mogambo">
                      <span>{item.nat}</span>

                      <span className="casino-nation-book text-center">
                        <span
                          className={`
                            ${(getProfitAndLoss(item) ||
                              0) >= 0
                              ? "text-success"
                              : "text-danger"
                            }
                            market-book
                          `}
                        >
                          {formatProfitLoss(
                            getProfitAndLoss(item)
                          )}
                        </span>
                      </span>

                    </span>

                  </div>
                </td>

                {/* ===============================
                    BACK
                =============================== */}

                <td
                  className={`
                    back
                    position-relative
                    responsive-w-40
                    cursor-pointer
                    ${getLockClass(item)}
                  `}
                  onClick={
                    item?.gstatus === "SUSPENDED"
                      ? undefined
                      : () => {
                        onSelect({
                          ...item,
                          otype: "back",
                        });
                      }
                  }
                >
                  <span className="casino-odds">
                    {item?.b || "-"}
                  </span>

                  {renderLock(item)}
                </td>

              </tr>
            </tbody>
          </table>
        ))}

      </div>

      {/* =====================================================
          TOTAL MARKET
      ===================================================== */}

      {totalMarket && (
        <div className="casino-table-box three-card-total">

          <table
            className="
              casino-table-poison
              common-table-padding
              com-casino-table-child-box
              mx-auto
            "
          >

            <tbody>

              <tr className="mogambo-row">


                <td className="text-start responsive-w-60">

                  <div className="common-casino-nation-detail">

                    <span className="white-space-nowrap-mogambo">

                      {totalMarket.nat}

                      <div className="casino-nation-book text-center cursor-pointer">

                        <span
                          className={`
                            ${(getSingleProfitAndLoss(
                            totalMarket
                          ) || 0) >= 0
                              ? "text-success"
                              : "text-danger"
                            }
                            market-book
                          `}
                        >
                          {formatProfitLoss(
                            getSingleProfitAndLoss(
                              totalMarket
                            )
                          )}
                        </span>

                      </div>

                    </span>

                  </div>

                </td>



                <td
                  className={`
                    lay
                    responsive-w-20
                    cursor-pointer
                    lay-box
                    ${getLockClass(totalMarket)}
                  `}
                  onClick={
                    totalMarket?.gstatus ===
                      "SUSPENDED"
                      ? undefined
                      : () => {
                        onSelect({
                          ...totalMarket,
                          otype: "lay",
                        });
                      }
                  }
                >

                  <span className="casino-odds w-100">
                    {totalMarket?.l || "-"}
                  </span>

                  <span className="casino-volume w-100 d-block">
                    {totalMarket?.lbhav || "-"}
                  </span>

                  {renderLock(totalMarket)}

                </td>


                <td
                  className={`
    back
    position-relative
    responsive-w-20
    cursor-pointer
    back-margin
    ${getLockClass(totalMarket)}
  `}
                  onClick={
                    totalMarket?.gstatus === "SUSPENDED"
                      ? undefined
                      : () => {
                        onSelect({
                          ...totalMarket,
                          otype: "back",
                        });
                      }
                  }
                >
                  <span className="casino-odds w-100">
                    {totalMarket?.b || "-"}
                  </span>

                  <span className="casino-volume w-100 d-block">
                    {totalMarket?.bbhav || "-"}
                  </span>

                  {renderLock(totalMarket)}
                </td>

              </tr>

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};

export default Mogambo;