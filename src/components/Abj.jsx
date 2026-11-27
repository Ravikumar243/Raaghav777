import React, { useEffect, useMemo, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Slider from "react-slick";

import BetLock from "./BetLock";
import "./AbjCustom.css";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Abj = ({ data, onSelect, bookBet }) => {


  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const ranks = [
    "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K",
  ];


  /* =========================================================
     OPENED CARDS (from API)
  ========================================================= */

  const openedCards = useMemo(() => {
    const cardData = data?.card ?? data?.cards ?? "";

    if (!cardData) return [];

    if (Array.isArray(cardData)) {
      return cardData.map((c) => String(c).trim()).filter(Boolean);
    }

    return String(cardData)
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);
  }, [data?.card, data?.cards]);


  /* =========================================================
     AB SLIDER LOGIC (same as ABSlider)
  ========================================================= */

  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const allCards = openedCards;

  const openingCard = allCards[0] ?? null;
  const fixedACard = allCards[1] ?? null;   // bottom
  const fixedBCard = allCards[2] ?? null;   // top

  const isOpenedCard = (card) =>
    card !== null &&
    card !== undefined &&
    card !== "" &&
    card !== 1 &&
    card !== "1";

  const remainingCards = useMemo(() => {
    return allCards
      .slice(3)
      .filter(
        (card) =>
          card !== 1 &&
          card !== "1" &&
          card !== null &&
          card !== undefined &&
          card !== ""
      );
  }, [allCards]);

  const sliderColumns = useMemo(() => {
    const columns = [];

    for (let i = 0; i < remainingCards.length; i += 2) {
      columns.push({
        empty: false,
        a: remainingCards[i + 1] ?? null, // TOP
        b: remainingCards[i] ?? null,     // BOTTOM
      });
    }

    const emptyColumns = Math.max(0, 3 - columns.length);

    return [
      ...Array.from({ length: emptyColumns }, (_, index) => ({
        empty: true,
        id: `empty-column-${index}`,
        a: null,
        b: null,
      })),
      ...columns,
    ];
  }, [remainingCards]);

  const renderCard = (card, alt) => {
    if (
      card === null ||
      card === undefined ||
      card === "" ||
      card === 1 ||
      card === "1"
    ) {
      return <div className="ab-video-empty-card" />;
    }

    return (
      <img
        src={`/v91/static/front/img/cards/${card}.jpg`}
        alt={alt}
        className="ab-video-card-image"
        onError={(e) => {
          // fallback if .jpg fails
          e.currentTarget.src = `/v91/static/front/img/cards/${card}.png`;
        }}
      />
    );
  };

  const renderBackCard = (alt) => (
    <img
      src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png"
      alt={alt}
      className="ab-video-card-image"
    />
  );

  const renderFixedCard = (card, alt) => {
    if (!isOpenedCard(card)) {
      return renderBackCard(`${alt} Back`);
    }
    return renderCard(card, alt);
  };

  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 350,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    swipe: true,
    draggable: true,
    touchMove: true,
    adaptiveHeight: false,
    variableWidth: false,
    beforeChange: (_, next) => setCurrentSlide(next),
  };

  const totalSlides = sliderColumns.length;
  const maxSlide = Math.max(0, totalSlides - 3);

  const goPrevious = () => {
    if (sliderRef.current && currentSlide > 0) {
      sliderRef.current.slickPrev();
    }
  };

  const goNext = () => {
    if (sliderRef.current && currentSlide < maxSlide) {
      sliderRef.current.slickNext();
    }
  };

  // Auto move to latest cards
  useEffect(() => {
    if (!sliderRef.current || sliderColumns.length <= 0) return;

    const timer = setTimeout(() => {
      const targetIndex = Math.max(0, sliderColumns.length - 3);
      sliderRef.current.slickGoTo(targetIndex);
      setCurrentSlide(targetIndex);
    }, 80);

    return () => clearTimeout(timer);
  }, [sliderColumns.length]);


  /* =========================================================
     BET HELPERS (same as before)
  ========================================================= */

  const getBet = (nat) => {
    const item = data?.sub?.find((item) => item.nat === nat);
    if (!item) return { profitLoss: undefined };

    const bets = (bookBet?.bets || []).filter(
      (bet) => bet.sectionId == item?.sid
    );

    const profitLoss =
      bets.length > 0
        ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0)
        : undefined;

    return { ...item, profitLoss };
  };

  const getLastBet = (nat) => {
    const subArray = data?.sub || [];
    const item = subArray.findLast((item) => item.nat === nat);
    if (!item) return { profitLoss: undefined };

    const bets = (bookBet?.bets || []).filter(
      (bet) => bet.sectionId == item?.sid
    );

    const profitLoss =
      bets.length > 0
        ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0)
        : undefined;

    return { ...item, profitLoss };
  };

  const sa = getBet("SA");
  const sb = getBet("SB");
  const firstA = getBet("1st Bet");
  const secondA = getBet("2nd Bet");
  const firstB = getLastBet("1st Bet");
  const secondB = getLastBet("2nd Bet");
  const odd = getBet("Joker Odd");
  const even = getBet("Joker Even");
  const spade = getBet("Joker Spade");
  const club = getBet("Joker Club");
  const heart = getBet("Joker Heart");
  const diamond = getBet("Joker Diamond");

  const renderBetBox = (label, item, type) => {
    const isLocked = item?.gstatus === "SUSPENDED";

    return (
      <div
        className={`abj-custom-odd-even ${isLocked ? "abj-locked" : ""}`}
        onClick={() => {
          if (isLocked) return;
          onSelect(
            {
              ...item,
              nat: `${item?.nat}${!!type ? ` ${type}` : ""}`,
              otype: "back",
            },
            data
          );
        }}
      >
        {isLocked && <BetLock content={<div className="lock-img" />} />}
        <b className="casino-odds">{label}</b>
        {label && <br />}
        <div className="casino-volume">{item?.b ?? 0}</div>
      </div>
    );
  };

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";
    return Number(value).toFixed(3).replace(/\.?0+$/, "");
  };


  /* =========================================================
     RENDER RESULT SLIDER (A/B dual row)
  ========================================================= */

  const renderResultSlider = () => {
    // if (!isOpenedCard(openingCard)) return null;

    return (
      <div className="Cards-result ab2">
        <div className="ab-video-result-inner">

          {/* A / B Labels */}
          <div className="ab-video-labels">
            <div className="ab-video-label">A</div>
            <div className="ab-video-label">B</div>
          </div>

          {/* Opening Card (Card 1) */}
          <div className="ab-video-opening-card">
            <div className="ab-video-history-card">
              {renderCard(openingCard, "Opening Card")}
            </div>
          </div>

          {/* Fixed Column (Card 2 & 3) */}
          <div className="ab-video-fixed-column">
            <div className="ab-video-history-card">
              {renderFixedCard(fixedBCard, "Fixed B Card")}
            </div>
            <div className="ab-video-history-card">
              {renderFixedCard(fixedACard, "Fixed A Card")}
            </div>
          </div>

          {/* Slider (Card 4 onward) */}
          {sliderColumns.length > 0 && (
            <div className="ab-video-history">

              {/* Top arrows */}
              <button
                type="button"
                className={`ab-video-row-arrow ab-video-row-arrow-left ab-video-row-arrow-top ${
                  currentSlide <= 0 ? "ab-video-arrow-disabled" : ""
                }`}
                onClick={goPrevious}
                disabled={currentSlide <= 0}
              >
                ‹
              </button>
              <button
                type="button"
                className={`ab-video-row-arrow ab-video-row-arrow-right ab-video-row-arrow-top ${
                  currentSlide >= maxSlide ? "ab-video-arrow-disabled" : ""
                }`}
                onClick={goNext}
                disabled={currentSlide >= maxSlide}
              >
                ›
              </button>

              {/* Bottom arrows */}
              <button
                type="button"
                className={`ab-video-row-arrow ab-video-row-arrow-left ab-video-row-arrow-bottom ${
                  currentSlide <= 0 ? "ab-video-arrow-disabled" : ""
                }`}
                onClick={goPrevious}
                disabled={currentSlide <= 0}
              >
                ‹
              </button>
              <button
                type="button"
                className={`ab-video-row-arrow ab-video-row-arrow-right ab-video-row-arrow-bottom ${
                  currentSlide >= maxSlide ? "ab-video-arrow-disabled" : ""
                }`}
                onClick={goNext}
                disabled={currentSlide >= maxSlide}
              >
                ›
              </button>

              <Slider ref={sliderRef} {...sliderSettings}>
                {sliderColumns.map((column, index) => (
                  <div
                    key={column.empty ? column.id : `column-${index}`}
                    className="ab-video-history-column"
                  >
                    <div className="ab-video-history-card">
                      {!column.empty && renderCard(column.a, `A Card ${index + 1}`)}
                    </div>
                    <div className="ab-video-history-card">
                      {!column.empty && renderCard(column.b, `B Card ${index + 1}`)}
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          )}
        </div>
      </div>
    );
  };


  /* =========================================================
     MAIN UI
  ========================================================= */

  return (
    <div
      className="andar-bahar-main abj abj-custom bg-table"
      style={{ marginTop: "5px" }}
    >
      <div>
        {renderResultSlider()}

        {/* ========== A / B BET AREA ========== */}
        <div className="com-casino-table-box abj-custom-bg-box">
          {/* A ROW */}
          <div className="playera-bets">
            <div className="playera-title"><b>A</b></div>

            <div className="player-sa">
              <div className="player-sa-box position-relative">
                {renderBetBox(sa?.nat, sa)}
              </div>
               {sa?.profitLoss !== undefined && (
                <div className="casino-nation-book text-center">
                  <div className={`${sa?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                    {formatProfitLoss(sa?.profitLoss)}
                  </div>
                </div>
              )}
            </div>
             

            <div className="player-bet">
              <div className="player-bet-box position-relative">
                {renderBetBox("First Bet", firstA, "A")}
              </div>
              {firstA?.profitLoss !== undefined && (
                <div className="casino-nation-book text-center">
                  <div className={`${firstA?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                    {formatProfitLoss(firstA?.profitLoss)}
                  </div>
                </div>
              )}
            </div>

            <div className="player-bet">
              <div className="player-bet-box position-relative">
                {renderBetBox("Second Bet", secondA, "A")}
              </div>
              {secondA?.profitLoss !== undefined && (
                <div className="casino-nation-book text-center">
                  <div className={`${secondA?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                    {formatProfitLoss(secondA?.profitLoss)}
                  </div>
                </div>
              )}
            </div>

            <div className="playera-title"><b>A</b></div>
          </div>

          {/* B ROW */}
          <div className="playera-bets">
            <div className="playera-title"><b>B</b></div>

            <div className="player-sa">
              <div className="player-sa-box position-relative">
                {renderBetBox(sb?.nat, sb)}
              </div>
              {sb?.profitLoss !== undefined && (
                <div className="casino-nation-book text-center">
                  <div className={`${sb?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                    {formatProfitLoss(sb?.profitLoss)}
                  </div>
                </div>
              )}
            </div>

            <div className="player-bet">
              <div className="player-bet-box position-relative">
                {renderBetBox("First Bet", firstB, "B")}
              </div>
              {firstB?.profitLoss !== undefined && (
                <div className="casino-nation-book text-center">
                  <div className={`${firstB?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                    {formatProfitLoss(firstB?.profitLoss)}
                  </div>
                </div>
              )}
            </div>

            <div className="player-bet">
              <div className="player-bet-box position-relative">
                {renderBetBox("Second Bet", secondB, "B")}
              </div>
              {secondB?.profitLoss !== undefined && (
                <div className="casino-nation-book text-center">
                  <div className={`${secondB?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                    {formatProfitLoss(secondB?.profitLoss)}
                  </div>
                </div>
              )}
            </div>

            <div className="playera-title"><b>B</b></div>
          </div>
        </div>

        {/* ========== ODD / EVEN + SUITS ========== */}
        <div className="com-casino-table-box mt-3">
          <div className="com-casino-table-child-box abj-custom-bg-box">
            <div className="ab2-box">
              <div className="casino-odds text-center casino-odds-top"><b>ODD</b></div>
              <div className="position-relative">{renderBetBox("", odd)}</div>
              {odd?.profitLoss !== undefined && (
                <div className="casino-nation-book text-center">
                  <div className={`${odd?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                    {formatProfitLoss(odd?.profitLoss)}
                  </div>
                </div>
              )}
            </div>

            <div className="ab2-box">
              <div className="casino-odds text-center casino-odds-top"><b>EVEN</b></div>
              <div className="position-relative">{renderBetBox("", even)}</div>
              {even?.profitLoss !== undefined && (
                <div className="casino-nation-book text-center">
                  <div className={`${even?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                    {formatProfitLoss(even?.profitLoss)}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="com-casino-table-child-box abj-custom-bg-box casino-table-right-box">
            {/* Spade / Club / Heart / Diamond - same as your original code */}
            {[
              { bet: spade, icon: "spade" },
              { bet: club, icon: "club" },
              { bet: heart, icon: "heart" },
              { bet: diamond, icon: "diamond" },
            ].map(({ bet, icon }) => (
              <div className="ab2-box" key={icon}>
                <div className="casino-odds">
                  <img
                    src={`/v91/static/front/img/icons/${icon}.png`}
                    className="mx-auto d-block"
                    alt={icon}
                  />
                </div>
                <div className="position-relative">{renderBetBox("", bet)}</div>
                {bet?.profitLoss !== undefined && (
                  <div className="casino-nation-book text-center">
                    <div className={`${bet?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book mx-auto`}>
                      {formatProfitLoss(bet?.profitLoss)}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ========== 13 JOKER CARDS ========== */}
        <div className="ab2cards mt-3">
          {ranks?.map((card, index) => {
            const bet = getBet(`Joker ${card}`);
            return (
              <div key={index}>
                <div
                  className={`card-odd-box-ab position-relative ${
                    bet?.gstatus === "SUSPENDED" ? "abj-card-locked" : "cursor-pointer"
                  }`}
                  onClick={() => {
                    if (bet?.gstatus === "SUSPENDED") return;
                    onSelect({ ...bet, otype: "back" }, data);
                  }}
                >
                  {bet?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <img
                    src={`/v91/static/front/img/cards/${card == 1 ? "A" : card}.png`}
                    alt={card}
                    className="main-card-face"
                  />
                </div>
                {bet?.profitLoss !== undefined && (
                  <div className="casino-nation-book text-center">
                    <span className={`${bet?.profitLoss >= 0 ? "text-success" : "text-danger"} market-book`}>
                      {formatProfitLoss(bet?.profitLoss)}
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

export default Abj;