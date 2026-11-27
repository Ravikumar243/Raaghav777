import React from "react";
import "./Trap.css";
import BetLock from "./BetLock";
import { calculateExposure, formatProfitLoss } from "./casinoExposure";
;

const Trap = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const sub = data?.sub || [];

  const playerA = sub?.find((item) => item.nat === "Player A");
  const playerB = sub?.find((item) => item.nat === "Player B");

  const visibleHighLow = sub?.find(
    (item) => item.subtype === "highlow" && item.visible === 1
  );
  const highLowOdds = visibleHighLow?.odds || [];

  const jqkCard = sub?.find(
    (item) => item.subtype === "jqk" && item.visible === 1
  );
  const jqkOdds = jqkCard?.odds?.[0];


  const getExposure = (runner, selectionSid) => {
    if (!runner) return undefined;

    const targetSid = selectionSid ?? runner.sid;

    // 1. Find the amount already provided by the spots API.
    const spot = spotsData?.sdata?.find((item) => {
      const matchesSelection =
        String(item?.sid) === String(targetSid) ||
        String(item?.subId) === String(targetSid);

      const matchesParent =
        selectionSid == null ||
        String(item?.sid) === String(runner?.sid);

      return matchesSelection && matchesParent;
    });

    if (spot?.amount !== undefined && spot?.amount !== null) {
      const amount = Number(spot.amount);
      if (Number.isFinite(amount)) return amount;
    }

    // 2. Calculate exposure from the placed bets.
    const exposureRunner = {
      ...runner,
      ...(selectionSid != null
        ? {
          sid: runner.sid,
          subId: selectionSid,
        }
        : {}),
    };

    const exposure = calculateExposure(
      exposureRunner,
      sub,
      bookBet?.bets
    );

    if (
      exposure === undefined ||
      exposure === null ||
      exposure === "" ||
      !Number.isFinite(Number(exposure))
    ) {
      return undefined;
    }

    return Number(exposure);
  };

  const expPlayerA = getExposure(playerA);
  const expPlayerB = getExposure(playerB);

  const lowOdd = highLowOdds.find((item) => item.nat === "Low");
  const highOdd = highLowOdds.find((item) => item.nat === "High");

  const expLow = getExposure(visibleHighLow, lowOdd?.sid);
  const expHigh = getExposure(visibleHighLow, highOdd?.sid);
  const expJqk = getExposure(jqkCard, jqkOdds?.sid);



  return (
    <div className="trap-container bg-table">
      <div className="trap-players-row">
        <div className="trap-player-box">

          <div className="trap-player-name">
            <span>Player A</span>


            <div className="trap-book">
              {expPlayerA !== undefined && (
                <span
                  className={`market-book ${Number(expPlayerA) >= 0
                    ? "text-success"
                    : "text-danger"
                    }`}
                >
                  {formatProfitLoss(expPlayerA)}
                </span>
              )}
            </div>

          </div>

          {/* BACK */}
          <div
            className={`trap-odds-box trap-back position-relative ${playerA?.gstatus === "SUSPENDED" ? "trap-locked" : ""
              }`}
            onClick={() =>
              onSelect(
                {
                  ...playerA,
                  otype: "back",
                },
                data
              )
            }
          >
            {playerA?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}

            {playerA?.b || 0}
          </div>

          {/* LAY */}
          <div
            className={`trap-odds-box trap-lay position-relative ${playerA?.gstatus === "SUSPENDED" ? "trap-locked" : ""
              }`}
            onClick={() =>
              onSelect(
                {
                  ...playerA,
                  otype: "lay",
                },
                data
              )
            }
          >
            {playerA?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}

            {playerA?.l || 0}
          </div>

        </div>


        {/* ================= PLAYER B ================= */}

        <div className="trap-player-box">

          <div className="trap-player-name">
            <span>Player B</span>


            <div className="trap-book">
              {expPlayerB !== undefined && (
                <span
                  className={`market-book ${Number(expPlayerB) >= 0
                    ? "text-success"
                    : "text-danger"
                    }`}
                >
                  {formatProfitLoss(expPlayerB)}
                </span>
              )}
            </div>

          </div>

          {/* BACK */}
          <div
            className={`trap-odds-box trap-back position-relative ${playerB?.gstatus === "SUSPENDED" ? "trap-locked" : ""
              }`}
            onClick={() =>
              onSelect(
                {
                  ...playerB,
                  otype: "back",
                },
                data
              )
            }
          >
            {playerB?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}

            {playerB?.b || 0}
          </div>

          {/* LAY */}
          <div
            className={`trap-odds-box trap-lay position-relative ${playerB?.gstatus === "SUSPENDED" ? "trap-locked" : ""
              }`}
            onClick={() =>
              onSelect(
                {
                  ...playerB,
                  otype: "lay",
                },
                data
              )
            }
          >
            {playerB?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}

            {playerB?.l || 0}
          </div>

        </div>

      </div>


      {/* =====================================================
        HIGH / LOW + JQK
    ===================================================== */}

      <div className="trap-bottom-row">

        {/* =================================================
          HIGH / LOW
      ================================================= */}

        <div className="trap-highlow-box">

          <div className="seven-up-down-box">

            {/* LOW */}
            <div
              className={`trap-highlow-side trap-low position-relative cursor-pointer ${visibleHighLow?.gstatus === "SUSPENDED" ? "trap-locked" : ""
                }`}
              onClick={() =>
                onSelect(
                  {
                    ...visibleHighLow,
                    nat: `${visibleHighLow?.nat} ${highLowOdds?.find(
                      (o) => o.nat === "Low"
                    )?.nat
                      }`,
                    subId:
                      highLowOdds?.find(
                        (o) => o.nat === "Low"
                      )?.sid,
                    otype: "back",
                    b:
                      highLowOdds?.find(
                        (o) => o.nat === "Low"
                      )?.b,
                  },
                  data
                )
              }
            >

              <div className="trap-highlow-content">

                <span className="trap-highlow-odds">
                  {highLowOdds?.find(
                    (o) => o.nat === "Low"
                  )?.b || 0}
                </span>

                <span className="trap-highlow-label">
                  LOW
                </span>
                {expLow !== undefined && expLow !== null && (
                  <span
                    className={`trap-highlow-book ${Number(expLow) >= 0 ? "text-success" : "text-danger"
                      }`}
                  >
                    {formatProfitLoss(expLow)}
                  </span>
                )}

              </div>

              {visibleHighLow?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}

            </div>


            {/* HIGH */}
            <div
              className={`trap-highlow-side trap-high position-relative cursor-pointer ${visibleHighLow?.gstatus === "SUSPENDED" ? "trap-locked" : ""
                }`}
              onClick={() =>
                onSelect(
                  {
                    ...visibleHighLow,
                    nat: `${visibleHighLow?.nat} ${highLowOdds?.find(
                      (o) => o.nat === "High"
                    )?.nat
                      }`,
                    subId:
                      highLowOdds?.find(
                        (o) => o.nat === "High"
                      )?.sid,
                    otype: "back",
                    b:
                      highLowOdds?.find(
                        (o) => o.nat === "High"
                      )?.b,
                  },
                  data
                )
              }
            >

              <div className="trap-highlow-content">

                <span className="trap-highlow-odds">
                  {highLowOdds?.find(
                    (o) => o.nat === "High"
                  )?.b || 0}
                </span>

                <span className="trap-highlow-label">
                  HIGH
                </span>

                {expHigh !== undefined && expHigh !== null && (
                  <span
                    className={`trap-highlow-book ${Number(expHigh) >= 0 ? "text-success" : "text-danger"
                      }`}
                  >
                    {formatProfitLoss(expHigh)}
                  </span>
                )}

              </div>

              {visibleHighLow?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}

            </div>


            {/* SEVEN */}
            <div className="seven-box">
              <img
                src="/v91/static/front/img/trape-seven.png"
                alt="Seven"
              />
            </div>

          </div>

        </div>


        {/* =================================================
          J Q K
      ================================================= */}

        <div className="trap-jqk-box">

          <div className="trap-jqk-cards">

            <img
              src="/v91/static/front/img/cards/J.png"
              alt="J"
            />

            <img
              src="/v91/static/front/img/cards/Q.png"
              alt="Q"
            />

            <img
              src="/v91/static/front/img/cards/K.png"
              alt="K"
            />

            {expJqk !== undefined && expJqk !== null && (
              <span
                className={`trap-jqk-book ${Number(expJqk) >= 0 ? "text-success" : "text-danger"
                  }`}
              >
                {formatProfitLoss(expJqk)}
              </span>
            )}

          </div>


          {/* JQK BACK */}
          <div
            className={`trap-odds-box trap-back position-relative ${jqkCard?.gstatus === "SUSPENDED" ? "trap-locked" : ""
              }`}
            onClick={() =>
              onSelect(
                {
                  ...jqkCard,
                  nat: `${jqkCard?.nat} ${jqkOdds?.nat}`,
                  subId: jqkOdds?.sid,
                  b: jqkOdds?.b,
                  otype: "back",
                },
                data
              )
            }
          >

            {jqkCard?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}

            {jqkOdds?.b || 0}

          </div>


          {/* JQK LAY */}
          <div
            className={`trap-odds-box trap-lay position-relative ${jqkCard?.gstatus === "SUSPENDED" ? "trap-locked" : ""
              }`}
            onClick={() =>
              onSelect(
                {
                  ...jqkCard,
                  nat: `${jqkCard?.nat} ${jqkOdds?.nat}`,
                  subId: jqkOdds?.sid,
                  l: jqkOdds?.l,
                  otype: "lay",
                },
                data
              )
            }
          >

            {jqkCard?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}

            {jqkOdds?.l || 0}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Trap;
