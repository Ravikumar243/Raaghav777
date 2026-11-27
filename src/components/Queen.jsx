
import React from "react";
import BetLock from "./BetLock";
import "./Queen.css";

const Queen = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find(
    (spot) => String(spot?.mid) === String(data?.mid)
  );

  return (
    <div
      className="com-casino-table-box queen-com-casino-table-box bg-table"
      style={{ marginTop: "5px" }}
    >
      {data?.sub?.map((item) => {
        const isSuspended =
          item?.gstatus?.toUpperCase() === "SUSPENDED";

        const spot = spotsData?.sdata?.find(
          (entry) => String(entry?.sid) === String(item?.sid)
        );

        const bookAmount = spot?.amount;

        return (
          <React.Fragment key={item.sid}>
            {/* DESKTOP */}
            <div className="casino-odd-box-container-queen queen-desktop">
              <div className="text-center w-100">
                <b>{item.nat}</b>
              </div>

              <div
                className={`casino-odds-box back rounded-0 position-relative ${isSuspended ? "queen-locked" : ""
                  }`}
                onClick={() =>
                  !isSuspended &&
                  onSelect({ ...item, otype: "back" }, data)
                }
              >
                {isSuspended && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                {item.b}
              </div>

              <div
                className={`casino-odds-box lay rounded-0 position-relative ${isSuspended ? "queen-locked" : ""
                  }`}
                onClick={() =>
                  !isSuspended &&
                  onSelect({ ...item, otype: "lay" }, data)
                }
              >
                {isSuspended && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                {item.l}
              </div>

              {bookAmount != null && (
                <div className="casino-nation-book text-center w-100">
                  <span
                    className={`market-book ${Number(bookAmount) >= 0
                        ? "text-success"
                        : "text-danger"
                      }`}
                  >
                    {bookAmount}
                  </span>
                </div>
              )}
            </div>

            {/* MOBILE */}
            <div className="queen-mobile-row">
              <div className="queen-mobile-total">
                <b>{item.nat}</b>
                <div className="queen-mobile-book">
                  {bookAmount != null && (
                    <span
                      className={`market-book ${Number(bookAmount) >= 0
                          ? "text-success"
                          : "text-danger"
                        }`}
                    >
                      {bookAmount}
                    </span>
                  )}
                </div>
              </div>

              {/* BACK */}
              <div
                className={`queen-mobile-back ${isSuspended ? "queen-mobile-locked" : ""
                  }`}
                onClick={() =>
                  !isSuspended &&
                  onSelect({ ...item, otype: "back" }, data)
                }
              >
                {isSuspended && (
                  <>
                    <div className="queen-mobile-overlay" />
                    <BetLock content={<div className="lock-img" />} />
                  </>
                )}
                <span>{item.b}</span>
              </div>

              {/* LAY */}
              <div
                className={`queen-mobile-lay ${isSuspended ? "queen-mobile-locked" : ""
                  }`}
                onClick={() =>
                  !isSuspended &&
                  onSelect({ ...item, otype: "lay" }, data)
                }
              >
                {isSuspended && (
                  <>
                    <div className="queen-mobile-overlay" />
                    <BetLock content={<div className="lock-img" />} />
                  </>
                )}
                <span>{item.l}</span>
              </div>



            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default Queen;
