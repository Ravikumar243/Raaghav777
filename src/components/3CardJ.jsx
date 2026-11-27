import React, { useState } from "react";
import Slider from "react-slick";
import "./3CardJ.css";
import "./cardsection.css";
import BetLock from "./BetLock";
import Remark from "./Remark";

const rankToImageMap = {
  A: "A",
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  J: "J",
  Q: "Q",
  K: "K",
};

const ThreeCardJ = ({ data, onSelect, bookBet, }) => {
  const [selected, setSelected] = useState(null);

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const ranks = [
    "A",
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

  const andarCards = ranks.map((rank) => ({
    rank,
    back: false,
    value: 0,
  }));

  const findBet = (name) => {
    const item = data?.sub?.find((item) => item?.nat === name);

    const bets = (bookBet?.bets || []).filter(
      (bet) => bet.sectionId == item?.sid
    );

    const profitLoss =
      bets.length > 0
        ? bets.reduce(
          (sum, bet) =>
            sum +
            (bet.betType === "lay"
              ? -Number(bet.amount)
              : Number(bet.amount) *
              (parseFloat(bet.odds || bet.uRate || 0) - 1)),
          0
        )
        : undefined;

    return { ...item, profitLoss };
  };

  /*
   * Mobile slider:
   * 9 cards visible
   * Next click = next 9 cards
   */
  const mobileSliderSettings = {
    dots: false,
    arrows: true,
    infinite: false,
    speed: 300,
    slidesToShow: 9,
    slidesToScroll: 9,
    swipeToSlide: false,
    draggable: true,
    swipe: true,
    touchMove: true,
  };

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };


  const renderCard = (card, index, isSuspend, odd, isAD = false, title) => {
    const selectedCard = data?.sub?.find(
      (item) => item?.subtype === card?.subtype
    );

    const profitLoss = spotsData?.sdata?.find(
      (item) =>
        item?.subId === card?.sid &&
        selectedCard?.sid === item?.sid
    )?.amount;

    const rank =
      card?.nat?.replace(/^(Andar|Bahar)\s*/, "") ?? card?.rank;

    const imageNumber =
      rankToImageMap[rank] ?? card?.rank;

    const cardImageUrl = `https://cdn.926assets.com/wver/v240/static/front/img/cards/${imageNumber}.png`;

    const allCardsBack =
      isAD &&
      andarCards?.length > 0 &&
      andarCards.every((item) => !item?.b);

    const boxSuspended = isSuspend || allCardsBack;

    return (
      <div className="card-odd-box" key={index}>
        {/* CARD VALUE */}
        <div className="card-value">
          {card?.l}
        </div>

        <div
          className={`card-wrapper ${selected?.type === title &&
            selected?.value?.includes(card?.rank)
            ? "selected-card"
            : ""
            } ${isAD && !card?.b
              ? "back"
              : "cursor-pointer"
            }`}
          onClick={() => {
            if (boxSuspended || (isAD && !card?.b)) return;

            const type = title;
            let selectedValue =
              selected?.type === type
                ? [...(selected?.value ?? [])]
                : [];

            const index = selectedValue.findIndex(
              (item) => item === card?.rank
            );

            if (index > -1) {
              selectedValue.splice(index, 1);
            } else if (selectedValue.length < 3) {
              selectedValue.push(card?.rank);
            }

            const selectedData = {
              value: selectedValue,
              type,
              clear: () => setSelected(null),
            };

            setSelected(selectedData);

            if (selectedValue.length === 3) {
              const selectedCard = findBet(type);

              onSelect(
                {
                  ...selectedCard,
                  nat: `${selectedCard?.nat} - ${selectedValue.join("")}`,
                  otype: type === "Yes" ? "back" : "lay",
                  ...(type === "No" ? { l: selectedCard?.b } : {}),
                },
                data,
                null,
                selectedData
              );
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

        {/* PROFIT / LOSS */}
        {profitLoss !== undefined && (
          <div className="casino-nation-book">
            <span
              className={`${profitLoss >= 0
                ? "text-success"
                : "text-danger"
                } market-book mx-auto`}
            >
              {formatProfitLoss(profitLoss)}
            </span>
          </div>
        )}
      </div>
    );
  };

  /*
   * Complete section.
   * Desktop = normal cards
   * Mobile = slider
   */
  const renderSection = ({
    title,
    bgColor,
    borderColor,
    isSuspend,
    odd,
    type,
    isAD = false,
  }) => {
    const allCardsBack =
      isAD &&
      andarCards?.length > 0 &&
      andarCards.every((card) => !card?.b);

    const boxSuspended = isSuspend || allCardsBack;

    return (
      <div
        className={`andar-box position-relative ${isSuspend ? "andar-box-suspended" : ""
          }`}
      >
        {/* TITLE */}
        <div className="cardj-title d-flex align-items-center cardj-title-responsive">
          <span>{title}</span>

          {findBet(title)?.profitLoss !== undefined && (
            <span
              className={`market-book ${findBet(title).profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                }`}
              style={{
                fontSize: "13px",
                fontWeight: 600,
                marginLeft: "8px",
              }}
            >
              {formatProfitLoss(findBet(title).profitLoss)}
            </span>
          )}
        </div>

        {/* ODDS */}
        {odd >= 0 && (
          <h4
            className="text-center w-100 mb-2"
            style={{ fontSize: "20px" }}
          >
            <b>{odd}</b>
          </h4>
        )}

        {/* CARD AREA ONLY: overlay stays inside this wrapper */}
        <div className="three-card-j-card-area">
          {boxSuspended && (
            <div className="andar-bahar-lock">
              <BetLock content={<div className="lock-img" />} />
            </div>
          )}

          {/* DESKTOP CARDS */}
          <div className="ab-cards three-card-j-desktop-cards">
            {andarCards.map((card, index) =>
              renderCard(card, index, isSuspend, odd, isAD, title)
            )}
          </div>

          {/* MOBILE SLIDER */}
          <div className="three-card-j-mobile-slider">
            <Slider {...mobileSliderSettings}>
              {andarCards.map((card, index) => (
                <div
                  key={index}
                  className="three-card-j-mobile-slide"
                >
                  {renderCard(card, index, isSuspend, odd, isAD, title)}
                </div>
              ))}
            </Slider>
          </div>
        </div>

        {/* REMARK: outside the overlay area */}
        {data?.remark && <Remark text={data.remark} noIcon />}
      </div>
    );
  };

  return (
    <div className="three-card-j-main">
      <div className="three-card-j-section yes-section">
        {renderSection({
          title: "Yes",
          bgColor: "#72BBEF",
          borderColor: "#72BBEF",
          isSuspend: findBet("Yes")?.gstatus === "SUSPENDED",
          odd: findBet("Yes")?.b,
          type: "Yes",
        })}

        {/* Selection handling */}
        <div className="three-card-j-selection-overlay">
          {andarCards.map(() => null)}
        </div>
      </div>

      <div className="three-card-j-section no-section">
        {renderSection({
          title: "No",
          bgColor: "#FAA9BA",
          borderColor: "#FAA9BA",
          isSuspend: findBet("No")?.gstatus === "SUSPENDED",
          odd: findBet("No")?.b,
          type: "No",
        })}
      </div>

    </div>
  );
};

export default ThreeCardJ;