import React, { useRef } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "./casino-bottom-result.css";

const label = {
  ab3: ["Winner"],
};

const AB20 = ({ data, gameType }) => {
  /* =====================================================
     CARD DATA
  ===================================================== */

  const allCards = data.card
    .split(",")
    .map((c) => c.trim());

  const parts = data.rdesc.split("#");

  const andarCards = [];
  const baharCards = [];

  allCards.forEach((card, idx) => {
    const originalIndex = idx + 1;

    /*
      Even cards -> ANDAR
      Odd cards  -> BAHAR
    */

    if (originalIndex % 2 === 0) {
      andarCards.push({
        card,
        index: originalIndex,
      });
    } else {
      baharCards.push({
        card,
        index: originalIndex,
      });
    }
  });


  /* =====================================================
     SLIDER REFS
  ===================================================== */

  const andarSliderRef = useRef(null);
  const baharSliderRef = useRef(null);


  /* =====================================================
     SLICK SETTINGS
  ===================================================== */

  const sliderSettings = {
    dots: false,

    infinite: false,

    speed: 400,

    variableWidth: true,

    slidesToShow: 1,

    /*
      IMPORTANT:
      Every arrow click moves 4 cards
    */
    slidesToScroll: 4,

    /*
      We are using custom arrows outside Slick
    */
    arrows: false,

    swipeToSlide: true,

    draggable: true,

    touchMove: true,
  };


  /* =====================================================
     RENDER CARDS
  ===================================================== */

  const renderCards = (cards, sliderRef) => {
    return (
      <div className="ab-slider-area">

        {/* =================================================
            LEFT ARROW
        ================================================= */}

        <button
          type="button"
          className="ab-nav-button ab-prev-button"
          onClick={() => {
            sliderRef.current?.slickPrev();
          }}
        >
          <span>‹</span>
        </button>


        {/* =================================================
            CARDS
        ================================================= */}

        <div className="ab-slider-box">

          <Slider
            ref={sliderRef}
            {...sliderSettings}
            className="casino-result-cards ab-casino-slider"
          >

            {cards.map(({ card, index }) => (
              <div
                key={index}
                className="ab-card-slide"
              >

                {/* CARD NUMBER */}

                <div className="ab-card-index">
                  {index}
                </div>


                {/* CARD IMAGE */}

                <img
                  src={`/v91/static/front/img/cards/${card}.jpg`}
                  alt={card}
                  className="ab-card-img"
                />

              </div>
            ))}

          </Slider>

        </div>


        {/* =================================================
            RIGHT ARROW
        ================================================= */}

        <button
          type="button"
          className="ab-nav-button ab-next-button"
          onClick={() => {
            sliderRef.current?.slickNext();
          }}
        >
          <span>›</span>
        </button>

      </div>
    );
  };


  const hasWinnerInfo =
    label?.[gameType]?.length > 0;

  return (
    <div className="ab-result-container">

      <div className={`ab-result-content ${!hasWinnerInfo ? "ab-no-info" : ""
        }`}>


        {/* =================================================
            LEFT SIDE
            ANDAR + BAHAR
        ================================================= */}

        <div className="ab-result-cards-section">


          {/* =================================================
              ANDAR
          ================================================= */}

          <div className="ab-result-row">

            <div className="ab-result-title">
              ANDAR
            </div>

            <div className="ab-result-slider-wrap">

              {renderCards(
                andarCards,
                andarSliderRef
              )}

            </div>

          </div>


          {/* =================================================
              BAHAR
          ================================================= */}

          <div className="ab-result-row">

            <div className="ab-result-title">
              BAHAR
            </div>

            <div className="ab-result-slider-wrap">

              {renderCards(
                baharCards,
                baharSliderRef
              )}

            </div>

          </div>


        </div>


        {/* =================================================
            WINNER
        ================================================= */}

        {label?.[gameType]?.length > 0 && (

          <div className="ab-result-winner-row">

            <div className="casino-result-desc ab-winner-box">

              {label?.[gameType]?.map(
                (item, index) => (

                  <div
                    className="casino-result-desc-item"
                    key={index}
                  >

                    <div>
                      {item}
                    </div>

                    <div>
                      {parts?.[index]?.replace(
                        "~",
                        "\u00A0"
                      )}
                    </div>

                  </div>

                )
              )}

            </div>

          </div>

        )}

      </div>

    </div>
  );
};

export default AB20;