import React from "react";
import "./cardsection.css";
import BetLock from "./BetLock";

const rankToImageMap = {
  A: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  J: 11,
  Q: 12,
  K: 13,
};

const CardSection = ({
  data,
  title,
  cards,
  bgColor,
  borderColor,
  isSuspend,
  odd,
  isAD = false,
  onSelect,
  spotsData,
  selected,
}) => {


  console.log(spotsData, 'spotsDatakjlsd')
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };


  const allCardsBack =
    isAD &&
    cards?.length > 0 &&
    cards.every((card) => !card?.b);

  const boxSuspended = isSuspend || allCardsBack;


  const CARD_BASE_URL =
    "https://wver.sprintstaticdata.com/v238/static/front/img/andar-bahar-cards";


  console.log(data?.mid, spotsData?.mid, "midsdkfsjdl")
  const isSameMid =
    data?.mid != null &&
    spotsData?.mid != null &&
    String(data.mid) === String(spotsData.mid);



  console.log("===== ROUND CHECK =====", {
    dataMid: data?.mid,
    spotsMid: spotsData?.mid,
    isSameMid,
    isSuspend,
    totalCards: cards?.length,
    spotsData: spotsData?.sdata,
  });

  return (
    <div
      className={`andar-box position-relative ${isSuspend ? "andar-box-suspended" : ""
        }`}
    >

      {boxSuspended && (
        <div className="andar-bahar-lock">
          <BetLock content={<div className="lock-img" />} />
        </div>
      )}

      <div className={`ab-title ${title}`}>{title}</div>

      {odd >= 0 && (
        <h4
          className="text-center w-100 mb-2"
          style={{ fontSize: "20px" }}
        >
          <b>{odd}</b>
        </h4>
      )}

      <div className="ab-cards">



        {cards?.map((card, index) => {

          // Get all bets matching this card's subId
          const matchedSpots = spotsData?.sdata?.filter(
            (item) => String(item?.subId) === String(card?.sid)
          ) || [];

          // Add all amounts having the same subId
          const totalProfitLoss = matchedSpots.reduce(
            (total, item) => total + Number(item?.amount || 0),
            0
          );

          console.log("CARD PROFIT LOSS CHECK", {
            cardSid: card?.sid,
            matchedSpots,
            totalRecords: matchedSpots.length,
            totalAmount: totalProfitLoss,
          });

          const rank =
            card?.nat?.replace(/^(Andar|Bahar)\s*/, "") ??
            card?.rank;

          const imageNumber =
            rankToImageMap[rank] ?? card?.rank;

          const cardImageUrl =
            `https://wver.sprintstaticdata.com/v238/static/front/img/andar-bahar-cards/${imageNumber}.png`;

          return (
            <div
              className="card-odd-box"
              key={index}
            >

              {/* CARD VALUE */}
              <div className="card-value">
                {card?.l}
              </div>

              <div
                className={`card-wrapper ${selected?.includes(card?.rank) ? "selected-card" : ""
                  } ${isAD && !card?.b
                    ? "back"
                    : "cursor-pointer"
                  }`}
                onClick={() => {
                  if (boxSuspended) return;

                  if (
                    (!boxSuspended && !(isAD && !card?.b)) ||
                    odd > 0
                  ) {
                    onSelect(card);
                  }
                }}
              >
                {card?.b || !isAD ? (
                  <img
                    src={cardImageUrl}
                    alt={rank}
                    className="card-ab-img"
                  />
                ) : (
                  <img
                    src="https://wver.sprintstaticdata.com/v238/static/front/img/andar-bahar-cards/0.png"
                    alt="Card back"
                    className="card-ab-img"
                  />
                )}
              </div>

              <div className="casino-nation-book card-profit-loss-slot">
                {matchedSpots.length > 0 && (
                  <span className="text-danger market-book mx-auto">
                    -{formatProfitLoss(Math.abs(totalProfitLoss))}
                  </span>
                )}
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
};

export default CardSection;