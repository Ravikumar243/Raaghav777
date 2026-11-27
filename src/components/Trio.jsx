import React from "react";
import BetLock from "./BetLock";
import "./Trio.css";

const BetBox = ({ back, lay, gstatus, onSelect }) => {
  const isSuspended = gstatus === "SUSPENDED";

  return (
    <>
      {/* BACK */}
      <div
        className={`box blue position-relative rounded-0 casino-odds-box-trio p-0 ${isSuspended ? "trio-suspended" : ""
          }`}
        style={{ minWidth: "unset" }}
        onClick={() => {
          if (!isSuspended) {
            onSelect("back");
          }
        }}
      >
        {isSuspended && (
          <BetLock content={<div className="lock-img" />} />
        )}

        <div className="common-casino-nation-detail text-center">
          <span className="text-black mx-auto casino-odds">
            {back}
          </span>
        </div>
      </div>

      {/* LAY */}
      {lay !== undefined && (
        <div
          className={`box pink position-relative rounded-0 casino-odds-box-trio p-0 ${isSuspended ? "trio-suspended" : ""
            }`}
          onClick={() => {
            if (!isSuspended) {
              onSelect("lay");
            }
          }}
          style={{ minWidth: "unset" }}
        >
          {isSuspended && (
            <BetLock content={<div className="lock-img" />} />
          )}

          <div className="common-casino-nation-detail text-center">
            <span className="text-black casino-odds mx-auto">
              {lay}
            </span>
          </div>
        </div>
      )}
    </>
  );
};

const Trio = ({ data, onSelect, bookBet }) => {
  const items = data?.sub || [];

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const getProfitLoss = (item) => {
    const matchedItem = spotsData?.sdata?.find(
      (entry) => String(entry?.sid) === String(item?.sid)
    );

    return matchedItem?.amount;
  };

  const topRow = items.slice(0, 3);
  const midRow = items.slice(3, 7);
  const bottomRow = items.slice(7, 12);

  return (
    <div className="casino-table-trio">

      {/* =====================================================
          TOP ROW
      ===================================================== */}
      <div className="com-casino-table-box trio-top-row">

        {topRow.map((item, index) => (
          <div
            className={`casino-odd-box-container text-center ${index === 0
              ? "session-container"
              : "judgement-container"
              }`}
            key={item.sid}
          >

            {/* TITLE */}
            <div
              className={`team-name w-100 ${index === 0 ? "trio-session-title" : ""
                }`}
            >
              <b>{item.nat}</b>
              {index === 0 &&
                getProfitLoss(item) !== undefined &&
                getProfitLoss(item) !== null &&
                getProfitLoss(item) !== "" && (
                  <span
                    className={`trio-session-book ${Number(getProfitLoss(item)) >= 0
                      ? "text-success"
                      : "text-danger"
                      }`}
                  >
                    {getProfitLoss(item)}
                  </span>
                )}
            </div>

            {/* ODDS */}
            <BetBox
              back={item.b}
              lay={item.l}
              gstatus={item.gstatus}
              onSelect={(otype) =>
                onSelect({
                  ...item,
                  otype,
                })
              }
            />

            {/* PROFIT / LOSS */}
            {index !== 0 &&
              getProfitLoss(item) !== undefined &&
              getProfitLoss(item) !== null &&
              getProfitLoss(item) !== "" && (
                <div className="casino-nation-book trio-profit-loss">
                  <span
                    className={
                      Number(getProfitLoss(item)) >= 0
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    {getProfitLoss(item)}
                  </span>
                </div>
              )}
          </div>
        ))}

      </div>

      {/* =====================================================
          MIDDLE ROW - 4 ITEMS
      ===================================================== */}
      <div className="com-casino-table-box triocards mt-3">

        {midRow.map((item) => (
          <div
            className="casino-odd-box-container"
            key={item.sid}
          >

            {/* TITLE */}
            <div className="team-name text-center w-100">
              <b>{item.nat}</b>
            </div>

            {/* ODDS */}
            <BetBox
              back={item.b}
              lay={item.l}
              gstatus={item.gstatus}
              onSelect={(otype) =>
                onSelect({
                  ...item,
                  otype,
                })
              }
            />

            {/* PROFIT / LOSS */}
            {/* PROFIT / LOSS BELOW BOTH BOXES */}
            {getProfitLoss(item) !== undefined &&
              getProfitLoss(item) !== null &&
              getProfitLoss(item) !== "" && (
                <div className="casino-nation-book trio-profit-loss">
                  <span
                    className={
                      Number(getProfitLoss(item)) >= 0
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    {getProfitLoss(item)}
                  </span>
                </div>
              )}

          </div>
        ))}

      </div>

      {/* =====================================================
          BOTTOM ROW - 5 ITEMS
      ===================================================== */}
      <div className="com-casino-table-box trioodds mt-3">

        {bottomRow.map((item) => {
          const isSuspended = item.gstatus === "SUSPENDED";

          return (
            <div
              className="casino-odd-box-container text-center"
              key={item.sid}
            >
              <div className="team-name w-100">
                <b>{item.nat}</b>
              </div>

              <div className="middle-cell position-relative flex-row">

                <div
                  className={`box blue position-relative rounded-0 p-0 ${isSuspended ? "trio-suspended" : ""
                    }`}
                  onClick={() => {
                    if (!isSuspended) {
                      onSelect({
                        ...item,
                        otype: "back",
                      });
                    }
                  }}
                >
                  {isSuspended && (
                    <BetLock content={<div className="lock-img" />} />
                  )}

                  <div className="common-casino-nation-detail text-center">
                    <span className="text-black mx-auto casino-odds">
                      {item.b}
                    </span>
                  </div>
                </div>

              </div>

              {/* PROFIT / LOSS BELOW SINGLE BOX */}
              {getProfitLoss(item) !== undefined &&
                getProfitLoss(item) !== null &&
                getProfitLoss(item) !== "" && (
                  <div className="casino-nation-book trio-profit-loss">
                    <span
                      className={
                        Number(getProfitLoss(item)) >= 0
                          ? "text-success"
                          : "text-danger"
                      }
                    >
                      {getProfitLoss(item)}
                    </span>
                  </div>
                )}
            </div>
          );
        })}

      </div>

    </div>
  );
};

export default Trio;