import React, {
  useRef,
  useEffect,
  useMemo,
} from "react";

import Slider from "react-slick";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

import { anderBaharResult } from "@/libs/utils";


const PrevArrow = ({ sliderRef }) => {
  return (
    <button
      type="button"
      className="ab4-custom-arrow ab4-prev-arrow"
      onClick={() => {
        sliderRef?.current?.slickPrev();
      }}
      aria-label="Previous"
    >
      ‹
    </button>
  );
};

const NextArrow = ({ sliderRef }) => {
  return (
    <button
      type="button"
      className="ab4-custom-arrow ab4-next-arrow"
      onClick={() => {
        sliderRef?.current?.slickNext();
      }}
      aria-label="Next"
    >
      ›
    </button>
  );
};


const ResultSlider = ({
  name,
  sectionCards,
  hideLabel,
  sliderRefs,
}) => {
  const previousLengthRef = useRef(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    sliderRefs.current[name] = sliderRef.current;
  }, [name, sliderRefs]);

  const getTargetPosition = (length) => Math.max(0, length - 3);

  useEffect(() => {
    const currentLength = sectionCards.length;

    if (!currentLength) {
      previousLengthRef.current = 0;
      return;
    }

    const previousLength = previousLengthRef.current;
    const targetPosition = getTargetPosition(currentLength);

    if (previousLength === 0 || currentLength > previousLength) {
      const timer = setTimeout(() => {
        if (sliderRef.current) {
          sliderRef.current.slickGoTo(targetPosition, true);
        }
      }, 50);

      return () => clearTimeout(timer);
    }

    previousLengthRef.current = currentLength;
  }, [sectionCards.length]);

  if (!sectionCards.length) return null;

  const emptySlots = Math.max(0, 3 - sectionCards.length);

  const sliderCards = [
    ...Array.from({ length: emptySlots }, (_, index) => ({
      empty: true,
      id: `empty-${name}-${index}`,
    })),
    ...sectionCards.map((card, index) => ({
      empty: false,
      card,
      index,
    })),
  ];

  const settings = {
    dots: false,
    infinite: false,
    speed: 350,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    variableWidth: true,
    adaptiveHeight: false,
    swipeToSlide: true,
    touchThreshold: 8,

    onInit: () => {
      const pos = getTargetPosition(sectionCards.length);
      setTimeout(() => {
        sliderRef.current?.slickGoTo(pos, false);
      }, 40);
    },
  };

  return (
    <div className="ab4-result-row">
      {!hideLabel && (
        <div className="ab4-player-label">{name}</div>
      )}

      <div
        className={`ab4-slider-row ${hideLabel ? "ab4-slider-full-width" : ""}`}
      >
        <PrevArrow sliderRef={sliderRef} />

        <div className="ab4-slider-viewport">
          <Slider ref={sliderRef} {...settings}>
            {sliderCards.map((item) => {
              if (item.empty) {
                return (
                  <div key={item.id} className="ab4-card-item ab4-empty-card">
                    <div className="ab4-card-placeholder" />
                  </div>
                );
              }

              return (
                <div
                  key={`${name}-${item.card}-${item.index}`}
                  className="ab4-card-item"
                >
                  <img
                    src={`/v91/static/front/img/cards/${item.card}.jpg`}
                    alt={`card-${item.card}`}
                    className="ab4-card"
                  />
                </div>
              );
            })}
          </Slider>
        </div>

        <NextArrow sliderRef={sliderRef} />
      </div>
    </div>
  );
};


/* =========================================================
   MAIN COMPONENT
========================================================= */

const SliderResult = ({
  cards = [],
  hideCount = false,
  gameType,
}) => {

  const sliderRefs = useRef({});


  /* =====================================================
     PROCESS CARDS
  ===================================================== */

  const updatedCard = useMemo(() => {

    if (
      !Array.isArray(cards) ||
      !cards.length
    ) {
      return null;
    }

    return anderBaharResult(cards);

  }, [cards]);


  if (!updatedCard) {
    return null;
  }


  const andarCards =
    Array.isArray(updatedCard?.ANDAR)
      ? updatedCard.ANDAR
      : [];


  const baharCards =
    Array.isArray(updatedCard?.BAHAR)
      ? updatedCard.BAHAR
      : [];


  const totalCards =
    andarCards.length +
    baharCards.length;


  if (!totalCards) {
    return null;
  }


  const hideAndarBaharLabel =
    ["ab20"].includes(gameType);


  return (
    <div className="ab4-result">

      {/* =================================================
          COUNT
      ================================================= */}

      {!hideCount && (
        <div className="ab4-next-count">

          Next Card Count:&nbsp;

          <span>
            {totalCards + 1} /{" "}
            {andarCards.length ===
              baharCards.length
              ? "Andar"
              : "Bahar"}
          </span>

        </div>
      )}


      {/* =================================================
          RESULT BODY
      ================================================= */}

      <div className="ab4-result-body">

        <ResultSlider
          name="ANDAR"
          sectionCards={andarCards}
          hideLabel={hideAndarBaharLabel}
          sliderRefs={sliderRefs}
        />

        <ResultSlider
          name="BAHAR"
          sectionCards={baharCards}
          hideLabel={hideAndarBaharLabel}
          sliderRefs={sliderRefs}
        />

      </div>

    </div>
  );
};


export default SliderResult;