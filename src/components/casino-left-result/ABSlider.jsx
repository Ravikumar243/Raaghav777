import React, { useEffect, useMemo, useRef, useState } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ABSlider.css";

const ABSlider = ({ cards = [] }) => {
  const sliderRef = useRef(null);

  const [currentSlide, setCurrentSlide] = useState(0);



  const allCards = useMemo(() => {
    if (!Array.isArray(cards)) {
      return [];
    }

    return cards;
  }, [cards]);


  /* =========================================================
     FIRST 3 CARDS

     Card 1 = Opening card
     Card 2 = Fixed card
     Card 3 = Fixed card

     Card 2 / Card 3 can be:
       1
       "1"
       null
       undefined

     In that case we show CARD BACK.
  ========================================================= */

  const openingCard = allCards[0] ?? null;

  const fixedACard = allCards[1] ?? null;

  const fixedBCard = allCards[2] ?? null;

  const isOpenedCard = (card) =>
    card !== null &&
    card !== undefined &&
    card !== "" &&
    card !== 1 &&
    card !== "1";


  /* =========================================================
     REMAINING CARDS

     Card 4 onward.

     Here 1 means "not available yet", so we remove it
     because the slider should only contain opened cards.
  ========================================================= */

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

        // TOP
        a: remainingCards[i + 1] ?? null,

        // BOTTOM
        b: remainingCards[i] ?? null,
      });
    }


    const emptyColumns = Math.max(
      0,
      3 - columns.length
    );

    return [
      ...Array.from(
        { length: emptyColumns },
        (_, index) => ({
          empty: true,
          id: `empty-column-${index}`,
          a: null,
          b: null,
        })
      ),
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
      />
    );
  };




  const renderBackCard = (alt) => {
    return (
      <img
        src="https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png"
        alt={alt}
        className="ab-video-card-image"
      />
    );
  };





  const renderFixedCard = (card, alt) => {
    // Card has not opened yet
    if (!isOpenedCard(card)) {
      // Show BACK side
      return renderBackCard(`${alt} Back`);
    }

    // Card has opened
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

    beforeChange: (_, next) => {
      setCurrentSlide(next);
    },

    responsive: [
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
    ],
  };


  /* =========================================================
     TOTAL SLIDES
  ========================================================= */

  const totalSlides = sliderColumns.length;


  /* =========================================================
     MAX SLIDE

     Example:

     6 columns
     3 visible

     Maximum:
       6 - 3 = 3
  ========================================================= */

  const maxSlide = Math.max(
    0,
    totalSlides - 3
  );


  /* =========================================================
     PREVIOUS
  ========================================================= */

  const goPrevious = () => {
    if (!sliderRef.current) {
      return;
    }

    if (currentSlide <= 0) {
      return;
    }

    sliderRef.current.slickPrev();
  };


  /* =========================================================
     NEXT
  ========================================================= */

  const goNext = () => {
    if (!sliderRef.current) {
      return;
    }

    if (currentSlide >= maxSlide) {
      return;
    }

    sliderRef.current.slickNext();
  };


  /* =========================================================
     MOVE TO LATEST CARDS

     This makes the newest cards stay on the RIGHT side.

     Example:

       5   7   9
       4   6   8

     New card always appears at the right.
  ========================================================= */

  useEffect(() => {
    if (!sliderRef.current) {
      return;
    }

    if (sliderColumns.length <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      const targetIndex = Math.max(
        0,
        sliderColumns.length - 3
      );

      sliderRef.current.slickGoTo(targetIndex);

      setCurrentSlide(targetIndex);
    }, 100);

    return () => clearTimeout(timer);
  }, [sliderColumns.length]);


  /* =========================================================
     NOTHING TO SHOW
  ========================================================= */

  if (!isOpenedCard(openingCard)) {
    return null;
  }


  return (
    <div className="Cards-result ab2">

      <div className="ab-video-result-inner">


        <div className="ab-video-labels">

          <div className="ab-video-label">
            A
          </div>

          <div className="ab-video-label">
            B
          </div>

        </div>


        {/* =================================================
            FIRST CARD

            Card 1 is ALWAYS an actual opened card.
        ================================================= */}

        <div className="ab-video-opening-card">

          <div className="ab-video-history-card">

            {renderCard(
              openingCard,
              "Opening Card"
            )}

          </div>

        </div>

        {/* =================================================
    CARD 2 + CARD 3

    Card 1 opened:
      Card 2 -> BACK
      Card 3 -> BACK

    Card 2 opened:
      Card 2 -> FRONT
      Card 3 -> BACK

    Card 3 opened:
      Card 2 -> FRONT
      Card 3 -> FRONT
================================================= */}

        <div className="ab-video-fixed-column">

          {/* TOP = CARD 3 */}
          <div className="ab-video-history-card">
            {renderFixedCard(
              fixedBCard,
              "Fixed B Card"
            )}
          </div>

          {/* BOTTOM = CARD 2 */}
          <div className="ab-video-history-card">
            {renderFixedCard(
              fixedACard,
              "Fixed A Card"
            )}
          </div>

        </div>


        {/* =================================================
            SLIDER

            CARD 4 ONWARD
        ================================================= */}

        {sliderColumns.length > 0 && (

          <div className="ab-video-history">


            {/* =================================================
                TOP ROW ARROWS
            ================================================= */}

            <button
              type="button"
              className={`
                ab-video-row-arrow
                ab-video-row-arrow-left
                ab-video-row-arrow-top
                ${currentSlide <= 0
                  ? "ab-video-arrow-disabled"
                  : ""
                }
              `}
              onClick={goPrevious}
              disabled={currentSlide <= 0}
            >
              ‹
            </button>


            <button
              type="button"
              className={`
                ab-video-row-arrow
                ab-video-row-arrow-right
                ab-video-row-arrow-top
                ${currentSlide >= maxSlide
                  ? "ab-video-arrow-disabled"
                  : ""
                }
              `}
              onClick={goNext}
              disabled={currentSlide >= maxSlide}
            >
              ›
            </button>


            {/* =================================================
                BOTTOM ROW ARROWS
            ================================================= */}

            <button
              type="button"
              className={`
                ab-video-row-arrow
                ab-video-row-arrow-left
                ab-video-row-arrow-bottom
                ${currentSlide <= 0
                  ? "ab-video-arrow-disabled"
                  : ""
                }
              `}
              onClick={goPrevious}
              disabled={currentSlide <= 0}
            >
              ‹
            </button>


            <button
              type="button"
              className={`
                ab-video-row-arrow
                ab-video-row-arrow-right
                ab-video-row-arrow-bottom
                ${currentSlide >= maxSlide
                  ? "ab-video-arrow-disabled"
                  : ""
                }
              `}
              onClick={goNext}
              disabled={currentSlide >= maxSlide}
            >
              ›
            </button>


            {/* =================================================
                SLICK SLIDER
            ================================================= */}

            <Slider
              ref={sliderRef}
              {...sliderSettings}
            >

              {sliderColumns.map((column, index) => (
                <div
                  key={
                    column.empty
                      ? column.id
                      : `column-${index}`
                  }
                  className="ab-video-history-column"
                >

                  {/* TOP / A */}
                  <div className="ab-video-history-card">
                    {!column.empty &&
                      renderCard(
                        column.a,
                        `A Card ${index + 1}`
                      )}
                  </div>


                  {/* BOTTOM / B */}
                  <div className="ab-video-history-card">
                    {!column.empty &&
                      renderCard(
                        column.b,
                        `B Card ${index + 1}`
                      )}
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

export default ABSlider;