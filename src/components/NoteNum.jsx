import React from "react";
import "./NoteNum.css";
import BetLock from "./BetLock";

const NoteNum = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const cardImages = {
    A: "A",
    2: "2",
    3: "3",
    4: "4",
    5: "5",
    6: "6",
    7: "7",
    8: "8",
    9: "9",
    10: "10",
  };

  const getCardImageUrl = (card) =>
    `/v91/static/front/img/cards/single/${card}.jpg`;

  const getMainCardImage = (card) => `/v91/static/front/img/cards/${card}.png`;
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  const renderCardRow = (
    title,
    cards,
    back,
    lay,
    status,
    onSelect,
    profitLoss
  ) => (
    <div className="casino-odd-box-container-not-num">
      <div className="casino-nation-name mobile-market-bet-name">
        <span className="me-2">
          <b>{title}</b>

          {profitLoss !== undefined && (
            <div className="casino-nation-book market-nation-book mobile-market-book">
              <span
                className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book`}
              >
                {formatProfitLoss(profitLoss)}
              </span>
            </div>
          )}
        </span>
        <div className="casino-nation-card">
          {cards.map((card, i) => (
            <img key={i} src={getCardImageUrl(card)} alt={card} />
          ))}
        </div>



      </div>
      {/* <div className="d-flex gap-2"> */}
      <div
        className={`casino-odds-box back rounded-0 position-relative ${status === "SUSPENDED" ? "note-market-locked" : ""
          }`}
        onClick={() => onSelect("back")}
      >
        {status === "SUSPENDED" && (
          <div className="note-suspended-overlay">
            <BetLock
              content={<div className="lock-img" />}
            />
          </div>
        )}
        {back}
      </div>
      <div
        className={`casino-odds-box lay rounded-0 position-relative ${status === "SUSPENDED" ? "note-market-locked" : ""
          }`}
        onClick={() => onSelect("lay")}
      >
        {status === "SUSPENDED" && (
          <div className="note-suspended-overlay">
            <BetLock
              content={<div className="lock-img" />}
            />
          </div>
        )}
        {lay}
      </div>
      {/* </div> */}
      {profitLoss !== undefined && (
        <div className="casino-nation-book  market-nation-book text-center desktop-market-book">
          <span
            className={`${profitLoss >= 0 ? "text-success" : "text-danger"
              } market-book mx-auto`}
          >
            {formatProfitLoss(profitLoss)}
          </span>
        </div>
      )}
    </div>
  );

  const renderSuitBox = (
    title,
    title2,
    back,
    lay,
    status,
    onSelect,
    profitLoss
  ) => (
    <div className="casino-odd-box-container-not-num">
      <div className="casino-nation-name">
        <div className="casino-nation-color-card">
          <img src={`/v91/static/front/img/icons/${title}.png`} />
          <img src={`/v91/static/front/img/icons/${title2}.png`} />
        </div>
        {profitLoss !== undefined && (
          <div className="casino-nation-book market-nation-book mobile-market-book">
            <span
              className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                } market-book`}
            >
              {formatProfitLoss(profitLoss)}
            </span>
          </div>
        )}
      </div>
      {/* <div className="d-flex gap-2"> */}
      <div
        className={`casino-odds-box back rounded-0 position-relative ${status === "SUSPENDED" ? "note-market-locked" : ""
          }`}
        onClick={() => onSelect("back")}
      >
        {status === "SUSPENDED" && (
          <div className="note-suspended-overlay">
            <BetLock
              content={<div className="lock-img" />}
            />
          </div>
        )}
        {back}
      </div>
      <div
        className={`casino-odds-box lay rounded-0 position-relative ${status === "SUSPENDED" ? "note-market-locked" : ""
          }`}
        onClick={() => onSelect("lay")}
      >
        {status === "SUSPENDED" && (
          <div className="note-suspended-overlay">
            <BetLock
              content={<div className="lock-img" />}
            />
          </div>
        )}
        {lay}
      </div>
      {/* </div> */}
      {profitLoss !== undefined && (
        <div className="casino-nation-book  market-nation-book text-center desktop-market-book">
          <span
            className={`${profitLoss >= 0 ? "text-success" : "text-danger"
              } market-book mx-auto`}
          >
            {formatProfitLoss(profitLoss)}
          </span>
        </div>
      )}
    </div>
  );

  const getSub = (subtype) => {
    const item = data?.sub?.find(
      (s) => s.subtype === subtype && s.visible === 1
    );
    if (!item) return { profitLoss: undefined };

    const bets = bookBet?.bets || [];

    const groups = [
      ["Odd", "Even"],
      ["Red", "Black"],
      ["Low", "High"]
    ];

    const group = groups.find((g) => g.includes(item.nat));

    if (group) {
      let totalPL = 0;
      let hasBetsInGroup = false;

      for (const bet of bets) {
        const betItem = data?.sub?.find((s) => s.sid === bet.sectionId);
        if (!betItem) continue;

        if (group.includes(betItem.nat)) {
          hasBetsInGroup = true;
          const betAmount = Number(bet.amount);
          const betOdds = parseFloat(bet.odds || bet.uRate || 0);

          if (betItem.nat === item.nat) {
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

  const card2 = data?.sub?.find((s) => s.subtype === "card");

  return (
    <div className="note-number">

      {/* =====================================================
        TOP MARKET SECTION
    ===================================================== */}
      <div className="note-number-top">

        {/* ================= ODD ================= */}
        <div className="note-market-column">
          {renderCardRow(
            `${getSub("odd")?.nat}`,
            ["A", "3", "5", "7", "9"],
            getSub("odd")?.b,
            getSub("odd")?.l,
            getSub("odd")?.gstatus,
            (otype) =>
              onSelect(
                {
                  ...getSub("odd"),
                  otype,
                },
                data
              ),
            getSub("odd")?.profitLoss
          )}

          {renderCardRow(
            `${getSub("even")?.nat}`,
            ["2", "4", "6", "8", "10"],
            getSub("even")?.b,
            getSub("even")?.l,
            getSub("even")?.gstatus,
            (otype) =>
              onSelect(
                {
                  ...getSub("even"),
                  otype,
                },
                data
              ),
            getSub("even")?.profitLoss
          )}
        </div>


        {/* ================= BLACK / RED ================= */}
        <div className="note-market-column">

          {renderSuitBox(
            "spade",
            "club",
            getSub("black")?.b,
            getSub("black")?.l,
            getSub("black")?.gstatus,
            (otype) =>
              onSelect(
                {
                  ...getSub("black"),
                  otype,
                },
                data
              ),
            getSub("black")?.profitLoss
          )}

          {renderSuitBox(
            "heart",
            "diamond",
            getSub("red")?.b,
            getSub("red")?.l,
            getSub("red")?.gstatus,
            (otype) =>
              onSelect(
                {
                  ...getSub("red"),
                  otype,
                },
                data
              ),
            getSub("red")?.profitLoss
          )}

        </div>


        {/* ================= LOW / HIGH ================= */}
        <div className="note-market-column">

          {renderCardRow(
            `${getSub("low")?.nat}`,
            ["A", "2", "3", "4", "5"],
            getSub("low")?.b,
            getSub("low")?.l,
            getSub("low")?.gstatus,
            (otype) =>
              onSelect(
                {
                  ...getSub("low"),
                  otype,
                },
                data
              ),
            getSub("low")?.profitLoss
          )}

          {renderCardRow(
            `${getSub("high")?.nat}`,
            ["6", "7", "8", "9", "10"],
            getSub("high")?.b,
            getSub("high")?.l,
            getSub("high")?.gstatus,
            (otype) =>
              onSelect(
                {
                  ...getSub("high"),
                  otype,
                },
                data
              ),
            getSub("high")?.profitLoss
          )}

        </div>

      </div>


      {/* =====================================================
        BACCARAT SECTION
    ===================================================== */}
      <div className="note-baccarat-section">

        {/* ================= LEFT ================= */}
        <div className="note-baccarat-left">

          {/* Baccarat 1 */}
          <div className="note-baccarat-market">

            <div className="note-baccarat-title">
              <b>
                Baccarat 1
                <span>(1st, 2nd, 3rd card)</span>
              </b>
            </div>

            <div
              className={`note-baccarat-odds ${getSub("bacc")?.gstatus === "SUSPENDED" ? "note-market-locked" : ""
                }`}
              onClick={() => {
                if (getSub("bacc")?.gstatus === "SUSPENDED") return;

                onSelect(
                  {
                    ...getSub("bacc"),
                    otype: "back",
                  },
                  data
                );
              }}
            >
              {getSub("bacc")?.gstatus === "SUSPENDED" && (
                <div className="note-baccarat-lock">
                  <BetLock content={<div className="lock-img" />} />
                </div>
              )}

              {getSub("bacc")?.gstatus !== "SUSPENDED" && (
                <span className="note-baccarat-odd-value">
                  {getSub("bacc")?.b ?? "-"}
                </span>
              )}

              {getSub("bacc")?.profitLoss !== undefined && (
                <div className="note-baccarat-bet-amount">
                  <span
                    className={
                      getSub("bacc")?.profitLoss >= 0
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    {formatProfitLoss(getSub("bacc")?.profitLoss)}
                  </span>
                </div>
              )}
            </div>

          </div>


          {/* Baccarat 2 */}
          <div className="note-baccarat-market">

            <div className="note-baccarat-title">
              <b>
                Baccarat 2
                <span>(4th, 5th, 6th card)</span>
              </b>
            </div>

            {(() => {
              const baccarat2 = data?.sub?.find(
                (s) => s.nat === "Baccarat 2"
              );

              const bets = bookBet?.bets || [];

              const baccarat2Bets = bets.filter(
                (bet) => bet.sectionId == baccarat2?.sid
              );

              const baccarat2PL =
                baccarat2Bets.length > 0
                  ? baccarat2Bets.reduce(
                    (sum, bet) => sum - Number(bet.amount),
                    0
                  )
                  : undefined;

              const suspended =
                baccarat2?.gstatus === "SUSPENDED";

              console.log("Baccarat2 object:", baccarat2);
              console.log("Baccarat2 PL:", baccarat2PL);

              return (
                <div
                  className={`note-baccarat-odds ${suspended ? "note-market-locked" : ""
                    }`}
                  onClick={() => {
                    if (suspended) return;

                    onSelect(
                      {
                        ...baccarat2,
                        otype: "back",
                      },
                      data
                    );
                  }}
                >
                  {suspended && (
                    <div className="note-baccarat-lock">
                      <BetLock content={<div className="lock-img" />} />
                    </div>
                  )}

                  {!suspended && (
                    <span className="note-baccarat-odd-value">
                      {baccarat2?.b ?? "-"}
                    </span>
                  )}

                  {baccarat2PL !== undefined && (
                    <div className="note-baccarat-bet-amount">
                      <span
                        className={
                          baccarat2PL >= 0
                            ? "text-success"
                            : "text-danger"
                        }
                      >
                        {formatProfitLoss(baccarat2PL)}
                      </span>
                    </div>
                  )}
                </div>
              );
            })()}

          </div>

        </div>


        {/* ================= RIGHT CARD GRID ================= */}
        <div className="note-card-grid">

          {card2?.odds?.map((od, i) => {

            const label = od.nat.replace(
              "Card ",
              ""
            );

            const cardProfitLoss = spotsData?.sdata?.find(
              (item) =>
                item?.subId == od?.ssid &&
                item?.sid == card2?.sid
            )?.amount;

            const suspended =
              card2?.gstatus === "SUSPENDED";

            return (
              <div
                key={i}
                className="note-card-item"
              >
                <div className="note-card-odd">
                  {od.b}
                </div>

                <div
                  className={`note-card-image ${suspended ? "note-market-locked" : ""
                    }`}
                  onClick={() => {
                    if (suspended) return;

                    onSelect(
                      {
                        ...card2,
                        otype: "back",
                        nat: `${od?.nat}/${card2?.nat}`,
                        subId: od?.ssid,
                        b: od?.b,
                      },
                      data
                    );
                  }}
                >
                  {suspended && (
                    <div className="note-suspended-overlay">
                      <BetLock content={<div className="lock-img" />} />
                    </div>
                  )}

                  <img
                    src={getMainCardImage(label)}
                    alt={label}
                  />
                </div>

                {/* PROFIT / LOSS BELOW EACH CARD */}
                {cardProfitLoss !== undefined &&
                  cardProfitLoss !== null &&
                  cardProfitLoss !== "" && (
                    <div className="baccarat-card-profit-loss">
                      <span
                        className={
                          Number(cardProfitLoss) >= 0
                            ? "text-success"
                            : "text-danger"
                        }
                      >
                        {formatProfitLoss(cardProfitLoss)}
                      </span>
                    </div>
                  )}
              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
};

export default NoteNum;
