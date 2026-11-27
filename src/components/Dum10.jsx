
import React from "react";
import "./Dum10.css";
import BetLock from "./BetLock";
import { calculateExposure, formatProfitLoss } from "./casinoExposure";


const Dum10 = ({ data, onSelect, bookBet }) => {
  if (!data || !data.sub) return null;

  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  const matchBets = data.sub.find(
    (item) => item.etype === "match"
  );

  const fancyBets = data.sub.filter(
    (item) => item.etype === "fancy"
  );

  const getFancyByLabel = (label) =>
    fancyBets.find(
      (item) =>
        String(item?.nat ?? "").toLowerCase() ===
        label.toLowerCase()
    );

 const getExposure = (bet) => {
  if (!bet) return undefined;



  const spot = spotsData?.sdata?.find(
    (item) => String(item?.sid) === String(bet?.sid)
  );


  if (
    spot?.amount !== undefined &&
    spot?.amount !== null &&
    spot?.amount !== ""
  ) {
    return Number(spot.amount);
  }

  const exposure = calculateExposure(
    bet,
    data?.sub,
    bookBet?.bets
  );


  return exposure !== undefined && exposure !== null
    ? Number(exposure)
    : undefined;
};

  const renderBook = (exposure) => {
    if (exposure === undefined || exposure === null) {
      return null;
    }

    const value = Number(exposure);

    return (
      <div className="dum10-book text-center">
        <span
          className={`market-book ${
            value >= 0 ? "text-success" : "text-danger"
          }`}
        >
          {formatProfitLoss(value)}
        </span>
      </div>
    );
  };

  const renderMatchOdds = () => {
    if (!matchBets) return null;

    const isSuspended = matchBets?.gstatus === "SUSPENDED";
    const matchExposure = getExposure(matchBets);

    return (
      <div className="dum10-match-row">
        <div className="dum10-match-title">
          <span>{matchBets?.nat}</span>
          {renderBook(matchExposure)}
        </div>

        <div
          className={`dum10-match-odd dum10-back position-relative ${
            isSuspended ? "dum10-suspended" : ""
          }`}
          onClick={() =>
            !isSuspended &&
            onSelect({ ...matchBets, otype: "back" })
          }
        >
          {matchBets?.b}

          {isSuspended && (
            <BetLock content={<div className="lock-img" />} />
          )}
        </div>

        <div
          className={`dum10-match-odd dum10-lay position-relative ${
            isSuspended ? "dum10-suspended" : ""
          }`}
          onClick={() =>
            !isSuspended &&
            onSelect({ ...matchBets, otype: "lay" })
          }
        >
          {matchBets?.l}

          {isSuspended && (
            <BetLock content={<div className="lock-img" />} />
          )}
        </div>
      </div>
    );
  };

  const renderFancyBox = ({
    label,
    symbolImages,
    symbolClass,
  }) => {
    const bet = getFancyByLabel(label);

    if (!bet) return null;

    const isSuspended = bet?.gstatus === "SUSPENDED";
    const exposure = getExposure(bet);

    return (
      <div className="dum10-fancy-item" key={label}>
        {/* Odds displayed above the box */}
        <div className="dum10-fancy-odds">
          {bet?.b}
           
        </div>

        {/* Selection box */}
        <div
          className={`dum10-fancy-box position-relative ${
            isSuspended ? "dum10-suspended" : ""
          }`}
          onClick={() =>
            !isSuspended &&
            onSelect({ ...bet, otype: "back" })
          }
        >
          {symbolImages ? (
            <span
              className={`dum10-card-symbol ${symbolClass || ""}`}
            >
              {symbolImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${label}-${index}`}
                  className="dum10-symbol-image"
                />
              ))}
            </span>
          ) : (
            <span className="dum10-fancy-label">
              {label}
            </span>
          )}

          {isSuspended && (
            <BetLock content={<div className="lock-img" />} />
          )}

          {renderBook(exposure)}
        </div>
       
      </div>
    );
  };

  return (
    <div className="dum10-container">
      {/* Top Match section */}
      {renderMatchOdds()}

      <div className="dum10-separator" />

      {/* Bottom Fancy section */}
      <div className="dum10-fancy-grid">
        {renderFancyBox({
          label: "Even",
        })}

        {renderFancyBox({
          label: "Odd",
        })}

        {renderFancyBox({
          label: "Red",
          symbolImages: [
            "https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png",
            "https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png",
          ],
          symbolClass: "dum10-red-symbol",
        })}

        {renderFancyBox({
          label: "Black",
          symbolImages: [
            "https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png",
            "https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png",
          ],
          symbolClass: "dum10-black-symbol",
        })}
      </div>
    </div>
  );
};

export default Dum10;
