import React from "react";
import BetLock from "./BetLock";
import './Dt20.css'

const Dt20 = ({ onSelect, data, bookBet }) => {
  const sub = data?.sub || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const imageUrl = (card) =>
    `/v91/static/front/img/cards/${card == 1 ? "A" : card}.png`;
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  const getByNat = (nat) => {
    const item = sub.find((item) => item.nat === nat);
    if (!item) return { profitLoss: undefined };
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0) : undefined;
    return { ...item, profitLoss };
  };
  const getCards = (side) =>
    sub
      .filter((item) => item.nat.startsWith(`${side} Card`))
      .sort((a, b) => a.sr - b.sr);

  const dragonItem = getByNat("Dragon");
  const tigerItem = getByNat("Tiger");

  const isDragonBet = Math.abs(dragonItem?.profitLoss || 0) > 0;
  const isTigerBet = Math.abs(tigerItem?.profitLoss || 0) > 0;

  const renderOddBox = (
    bet,
    label,
    className = "",
    isDisabled = false,
    showDefaultZero = false
  ) => {


    const isSuspended = bet?.gstatus === "SUSPENDED";
    const disabled = isDisabled || isSuspended;

    return (
      <div
        key={label}
        className={`dt20-odd-box ${className} w-100 text-center`}
      >
        {/* ODDS */}
        <div className="casino-odds text-center">
          <b>{bet?.b ?? "-"}</b>
        </div>

        <div
          className={`
    casino-odds-box
    back
    casino-odds-box-theme
    position-relative
    ${disabled ? "cursor-not-allowed" : ""}
    ${isSuspended ? "dt20-locked" : ""}
  `}
          onClick={() => {
            if (disabled) return;

            onSelect(
              {
                ...bet,
                otype: "back",
              },
              data
            );
          }}
        >
          {/* LABEL - FIXED POSITION */}
          <span className="casino-odds dt20-bet-label">
            <span className="dt20-label-text">
              {label}
            </span>

            {(showDefaultZero || bet?.profitLoss != null) && (
              <span
                className={`${bet?.profitLoss == null
                    ? "text-white"
                    : bet.profitLoss < 0
                      ? "text-danger"
                      : "text-success"
                  } market-book casino-nation-book dt20-profit-loss`}
              >
                {formatProfitLoss(bet?.profitLoss) || "0"}
              </span>
            )}
          </span>

          {/* LOCK - SEPARATE LAYER */}
          {isSuspended && (
            <BetLock content={<div className="lock-img" />} />
          )}
        </div>



      </div>
    );
  };

 const renderColorBox = (key) => {
  const bet = getByNat(key);
  const isSuspended = bet?.gstatus === "SUSPENDED";
  const isRed = key.includes("Red");

  const suitImages = isRed
    ? [
        "https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png",
        "https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png",
      ]
    : [
        "https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png",
        "https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png",
      ];

  return (
    <div
      key={key}
      className="dt20-odd-box dt20odds w-100 text-center"
    >
      {/* ODDS */}
      <div className="casino-odds text-center">
        <b>{bet?.b ?? "-"}</b>
      </div>

      {/* SUIT BOX */}
      <div
        className={`
          casino-odds-box
          back
          casino-odds-box-theme
          position-relative
          ${isSuspended ? "dt20-locked" : ""}
        `}
        onClick={() => {
          if (isSuspended) return;

          onSelect(
            {
              ...bet,
              otype: "back",
            },
            data
          );
        }}
      >
        {/* SUIT ICONS */}
        <div className="dt20-suit-icons">
          {suitImages.map((image, i) => (
            <img
              key={i}
              src={image}
              alt="suit"
              className="dt20-suit-icon"
            />
          ))}
        </div>

        {/* PROFIT / LOSS INSIDE THE BOX */}
        {bet?.profitLoss !== undefined && bet?.profitLoss !== null && (
          <span
            className={`${
              bet.profitLoss < 0
                ? "text-danger"
                : "text-success"
            } market-book casino-nation-book dt20-profit-loss dt20-color-profit-loss`}
          >
            {formatProfitLoss(bet.profitLoss)}
          </span>
        )}

        {/* LOCK */}
        {isSuspended && (
          <BetLock content={<div className="lock-img" />} />
        )}
      </div>
    </div>
  );
};

  const renderSection = (title, evensOdds, colors) => (
    <div className="dt20-casino-table-left-box bg-table-row">
      <h4 className="w-100 text-center mb-2">
        <b>{title.toUpperCase()}</b>
      </h4>
      <div className="d-flex gap-1 w-100">
        {evensOdds.map((key) =>
          renderOddBox(getByNat(key), key.split(" ")[1], "dt20odds")
        )}
        {colors.map((key) => renderColorBox(key))}
      </div>
    </div>
  );

  const renderCards = (title, side) => (
    <div className="dt20-casino-table-left-box bg-table">
      <div className="dt20cards">
        <h4 className="w-100 text-center mb-2">
          <b>
            {getCards(side)?.[0]?.b}
          </b>
        </h4>

        <div className="d-flex justify-content-center flex-wrap">
          {getCards(side).map((item, i) => {
            const cardValue = item.nat.split(" ").at(-1);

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

            const isSuspended = item?.gstatus === "SUSPENDED";
            return (
              <div
                key={i}
                className="card-odd-img-box text-center"
              >
                {/* CARD IMAGE + LOCK */}
                <div
                  className={`
        card-odd-box
        cursor-pointer
        text-center
        position-relative
        ${isSuspended ? "dt20-locked" : ""}
      `}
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
                  <img
                    src={imageUrl(cardValue)}
                    alt={item.nat}
                    className="card-odd-box-img"
                  />

                  {isSuspended && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                </div>

                {profitLoss !== undefined && (
                  <span
                    className={`dt20-card-profit-loss ${profitLoss >= 0 ? "text-success" : "text-danger"
                      } market-book casino-nation-book`}
                  >
                    {formatProfitLoss(profitLoss)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const topBets = [
    { key: "Dragon", className: "dt20dragon" },
    { key: "Tie", className: "dt20tie" },
    { key: "Tiger", className: "dt20tiger" },
    { key: "Pair", className: "dt20pair" },
  ];

  return (
    <div className="casino-table dt20 bg-table" style={{ marginTop: "5px" }}>
      <div className="dt20-casino-table-box p-1 bg-table-row">
        {topBets.map(({ key, className }) => {
          let isDisabled = false;
          if (key === "Dragon" && isTigerBet) isDisabled = true;
          if (key === "Tiger" && isDragonBet) isDisabled = true;
          return renderOddBox(getByNat(key), key, className, isDisabled, true);
        })}
      </div>

      <div className="dt20-casino-table-box mt-3 dt20-desktop-only">
        {renderSection(
          "Dragon",
          ["Dragon Even", "Dragon Odd"],
          ["Dragon Black", "Dragon Red"]
        )}
        {renderSection(
          "Tiger",
          ["Tiger Even", "Tiger Odd"],
          ["Tiger Black", "Tiger Red"]
        )}
      </div>

      <div className="dt20-casino-table-box mt-3 p-0 dt20-desktop-only">
        {renderCards("Dragon", "Dragon")}
        {renderCards("Tiger", "Tiger")}
      </div>



      <div className="dt20-mobile-content">

        {/* ===============================
      DRAGON
  =============================== */}

        <div className="dt20-mobile-side">

          {renderSection(
            "Dragon",
            ["Dragon Even", "Dragon Odd"],
            ["Dragon Black", "Dragon Red"]
          )}

          {renderCards("Dragon", "Dragon")}

        </div>


        {/* ===============================
      TIGER
  =============================== */}

        <div className="dt20-mobile-side">

          {renderSection(
            "Tiger",
            ["Tiger Even", "Tiger Odd"],
            ["Tiger Black", "Tiger Red"]
          )}

          {renderCards("Tiger", "Tiger")}

        </div>

      </div>
      <div className="casino-remark mt-1">
        <marquee scrollamount="3">{data?.remark || ""}</marquee>
      </div>
    </div>
  );
};

export default Dt20;
