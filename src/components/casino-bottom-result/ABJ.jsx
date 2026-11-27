
"use client";

import React, { useRef } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "./casino-bottom-result.css";

const ABJ = ({ data }) => {
  if (!data) return null;

  // API data
  const { card = "", rdesc = "" } = data;

  // Example: "Bahar#Club#Even#4"
  const [Winner, Suit, OddEven, JokerValue] = rdesc.split("#");

  // Normalize winner for comparison
  const normalizedWinner = Winner?.trim().toLowerCase();

  // Cards
  const cards = card
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);

  if (!cards.length) return null;

  // First card is the Joker
  const jokerCard = cards[0];

  const getRank = (c) => {
    if (!c) return "";
    return c.replace(/[^0-9JQKA]/g, "");
  };

  const jokerRank = getRank(jokerCard);

  // Deal cards until the Joker rank appears
  const dealtCards = cards.slice(1);

  const firstRowCards = [];
  const secondRowCards = [];

  let gameEnded = false;

  dealtCards.forEach((c, idx) => {
    if (gameEnded) return;

    // Even position -> B (Bahar)
    // Odd position -> A (Andar)
    if (idx % 2 === 0) {
      secondRowCards.push(c);
    } else {
      firstRowCards.push(c);
    }

    if (getRank(c) === jokerRank) {
      gameEnded = true;
    }
  });

  // Static first card and remaining slider cards
  const staticCardA = firstRowCards.slice(0, 1);
  const sliderCardsA = firstRowCards.slice(1);

  const staticCardB = secondRowCards.slice(0, 1);
  const sliderCardsB = secondRowCards.slice(1);

  // Slider refs
  const firstSliderRef = useRef(null);
  const secondSliderRef = useRef(null);

  // Slider settings
  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 350,
    variableWidth: true,
    slidesToShow: 5,
    slidesToScroll: 2,
    arrows: false,
    swipeToSlide: true,
    draggable: true,
    touchMove: true,
    adaptiveHeight: false,
  };

  // Static card
  const renderStaticCard = (cardValue, index) => (
    <div
      key={`${cardValue}-static-${index}`}
      className="abj-static-card"
    >
      <img
        src={`/v91/static/front/img/cards/${cardValue}.jpg`}
        alt={cardValue}
        className="abj-card-img"
      />
    </div>
  );

  // Slider
  const renderSlider = (rowCards, sliderRef, rowType) => {
    if (!rowCards.length) return null;

    // Show winner icon only for the winning row
    const isWinner = normalizedWinner === rowType.toLowerCase();

    return (
      <div className="abj-slider-area">
        {/* Left arrow */}
        <button
          type="button"
          className="abj-nav-button abj-prev-button"
          onClick={() => sliderRef.current?.slickPrev()}
          aria-label="Previous cards"
        >
          <span>‹</span>
        </button>

        {/* Cards slider */}
        <div className="abj-slider-box">
          <Slider
            ref={sliderRef}
            {...sliderSettings}
            className="abj-card-slider"
          >
            {rowCards.map((cardValue, index) => (
              <div
                key={`${cardValue}-slider-${index}`}
                className="abj-card-slide"
              >
                <img
                  src={`/v91/static/front/img/cards/${cardValue}.jpg`}
                  alt={cardValue}
                  className="abj-card-img"
                />
              </div>
            ))}
          </Slider>
        </div>

  
        

        {/* Right arrow */}
        <button
          type="button"
          className="abj-nav-button abj-next-button"
          onClick={() => sliderRef.current?.slickNext()}
          aria-label="Next cards"
        >
          <span>›</span>
        </button>
        {isWinner && (
          <div className="abj-winner-image">
            <img
              src="https://cdn.926assets.com/wver/v240/static/front/img/winner.png"
              alt={`${rowType} Winner`}
            />
          </div>
        )}
      </div>
    );
  };

  // A/B row
  const renderRow = (
    staticCards,
    sliderCards,
    sliderRef,
    rowType
  ) => (
    <div className="abj-card-row">
      <div className="abj-static-cards">
        {staticCards.map((cardValue, index) =>
          renderStaticCard(cardValue, index)
        )}
      </div>

      {renderSlider(sliderCards, sliderRef, rowType)}
    </div>
  );

  return (
    <div className="abj-result-container">
      <div className="abj-result-content">
        {/* Card section */}
        <div className="abj-card-section">
          {/* A/B labels */}
          <div className="abj-label-column">
            <div className="abj-label-row">
              <b>A</b>
            </div>

            <div className="abj-label-row">
              <b>B</b>
            </div>
          </div>

          {/* Joker */}
          <div className="abj-joker-column">
            <img
              src={`/v91/static/front/img/cards/${jokerCard}.jpg`}
              alt={jokerCard}
              className="abj-joker-card"
            />
          </div>

          {/* Card rows */}
          <div className="abj-rows-column">
            {/* A = Andar */}
            {renderRow(
              staticCardA,
              sliderCardsA,
              firstSliderRef,
              "Andar"
            )}

            {/* B = Bahar */}
            {renderRow(
              staticCardB,
              sliderCardsB,
              secondSliderRef,
              "Bahar"
            )}
          </div>
        </div>

        {/* Result information */}
        <div className="abj-result-info">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{Winner || "-"}</div>
            </div>

            <div className="casino-result-desc-item">
              <div>Suit</div>
              <div>{Suit || "-"}</div>
            </div>

            <div className="casino-result-desc-item">
              <div>Odd/Even</div>
              <div>{OddEven || "-"}</div>
            </div>

            <div className="casino-result-desc-item">
              <div>Joker</div>
              <div>{JokerValue || "-"}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ABJ;
