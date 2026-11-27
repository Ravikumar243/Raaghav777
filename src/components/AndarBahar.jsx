import React, {
  useEffect,
  useMemo,
  useRef,
} from "react";

import Slider from "react-slick";

import CardSection from "./CardSection";
import { anderBaharResult } from "@/libs/utils";
import "./andarbahar.css"


// =====================================================
// PREVIOUS ARROW
// =====================================================

const PrevArrow = ({ sliderRef }) => {
  return (
    <button
      type="button"
      className="ab-mobile-arrow ab-mobile-prev"
      onClick={() => {
        sliderRef?.current?.slickPrev();
      }}
      aria-label="Previous"
    >
      ‹
    </button>
  );
};


// =====================================================
// NEXT ARROW
// =====================================================

const NextArrow = ({ sliderRef }) => {
  return (
    <button
      type="button"
      className="ab-mobile-arrow ab-mobile-next"
      onClick={() => {
        sliderRef?.current?.slickNext();
      }}
      aria-label="Next"
    >
      ›
    </button>
  );
};


// =====================================================
// SINGLE RESULT ROW
// =====================================================

const ResultRow = ({
  name,
  cards,
}) => {
  const sliderRef = useRef(null);
  const previousLengthRef = useRef(0);

  const getTargetPosition = (length) => {
    return Math.max(0, length - 3);
  };


  // ===================================================
  // MOVE TO LATEST 3 CARDS WHEN NEW CARD COMES
  // ===================================================

  useEffect(() => {
    const currentLength = cards.length;

    if (!currentLength) {
      previousLengthRef.current = 0;
      return;
    }

    const previousLength = previousLengthRef.current;

    if (
      previousLength === 0 ||
      currentLength > previousLength
    ) {
      const targetPosition =
        getTargetPosition(currentLength);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          sliderRef.current?.slickGoTo(
            targetPosition,
            true
          );
        });
      });
    }

    previousLengthRef.current = currentLength;
  }, [cards.length]);


  if (!cards.length) {
    return null;
  }


  // ===================================================
  // KEEP 3 SLOTS
  // ===================================================

  const emptySlots = Math.max(
    0,
    3 - cards.length
  );

  const sliderCards = [
    ...Array.from(
      {
        length: emptySlots,
      },
      (_, index) => ({
        empty: true,
        id: `empty-${name}-${index}`,
      })
    ),

    ...cards.map((card, index) => ({
      empty: false,
      card,
      index,
    })),
  ];


  // ===================================================
  // SLIDER SETTINGS
  // ===================================================

  const settings = {
    dots: false,
    infinite: false,
    speed: 350,

    slidesToShow: 3,
    slidesToScroll: 3,

    arrows: false,

    variableWidth: false,
    adaptiveHeight: false,

    // Important for mobile width
    swipe: true,
    draggable: true,

    onInit: () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const position =
            getTargetPosition(cards.length);

          sliderRef.current?.slickGoTo(
            position,
            false
          );
        });
      });
    },
  };


  return (
    <div className="ab-mobile-result-row">

      <div className="ab-mobile-result-label">
        {name}
      </div>


      <div className="ab-mobile-slider-wrapper">

        <PrevArrow
          sliderRef={sliderRef}
        />

        <div className="ab-mobile-slider">

          <Slider
            ref={sliderRef}
            {...settings}
          >

            {sliderCards.map((item) => {

              // Empty slot
              if (item.empty) {
                return (
                  <div
                    key={item.id}
                    className="ab-mobile-slide"
                  >
                    <div className="ab-mobile-empty-card" />
                  </div>
                );
              }


              // Actual card
              return (
                <div
                  key={`${name}-${item.card}-${item.index}`}
                  className="ab-mobile-slide"
                >
                  <img
                    src={`/v91/static/front/img/cards/${item.card}.jpg`}
                    alt={`card-${item.card}`}
                    className="ab-mobile-result-card"
                  />
                </div>
              );
            })}

          </Slider>

        </div>


        <NextArrow
          sliderRef={sliderRef}
        />

      </div>

    </div>
  );
};



const AndarBahar = ({
  data,
  onSelect,
  bookBet,
}) => {



  const andarCards = data?.child?.filter(
    (item) =>
      item?.nat?.includes("Andar")
  );

  const baharCards = data?.child?.filter(
    (item) =>
      item?.nat?.includes("Bahar")
  );


  // ===================================================
  // SPOTS DATA
  // ===================================================

  const spotsData =
    bookBet?.spotsData?.find(
      (item) =>
        item?.mid == data?.mid
    );


  // ===================================================
  // RESULT CARDS
  // ===================================================

  const resultCards = useMemo(() => {

    if (!data?.card) {
      return [];
    }

    return data.card
      .split(",")
      .map((card) => card.trim())
      .filter(Boolean);

  }, [data?.card]);


  // ===================================================
  // PROCESS ANDAR / BAHAR RESULT
  // ===================================================

  const result = useMemo(() => {

    if (!resultCards.length) {
      return {
        ANDAR: [],
        BAHAR: [],
      };
    }

    const processed =
      anderBaharResult(resultCards);

    return {
      ANDAR: Array.isArray(processed?.ANDAR)
        ? processed.ANDAR
        : [],

      BAHAR: Array.isArray(processed?.BAHAR)
        ? processed.BAHAR
        : [],
    };

  }, [resultCards]);


  const totalResultCards =
    result.ANDAR.length +
    result.BAHAR.length;


  // ===================================================
  // SUSPEND LOGIC
  // ===================================================

  const andarSuspend =
    data?.sub?.[0]?.gstatus === "SUSPENDED" ||
    (
      result.ANDAR.length >
      result.BAHAR.length &&
      result.BAHAR.length > 0
    );


  const baharSuspend =
    data?.sub?.[0]?.gstatus === "SUSPENDED";


  // ===================================================
  // NEXT CARD SIDE
  // ===================================================

  const nextCardSide =
    result.ANDAR.length ===
      result.BAHAR.length
      ? "Andar"
      : "Bahar";


  return (
    <div className="andar-bahar-main">



      {totalResultCards > 0 && (
        <div className="ab-mobile-result">

          <div className="ab-mobile-next-count">
            Next Card Count:&nbsp;

            <span>
              {totalResultCards + 1} /{" "}
              {nextCardSide}
            </span>
          </div>


          <ResultRow
            name="ANDAR"
            cards={result.ANDAR}
          />


          {/* =============================================
              BAHAR RESULT
          ============================================= */}

          <ResultRow
            name="BAHAR"
            cards={result.BAHAR}
          />

        </div>
      )}

      <div className="ab-card-section">

        <CardSection
          data={data}
          title="Andar"
          cards={andarCards}
          bgColor="#F99C9C"
          borderColor="red"
          isSuspend={andarSuspend}
          isAD={true}

          onSelect={(card) => {

            const selectedCard =
              data?.sub?.find(
                (item) =>
                  item?.subtype ===
                  card?.subtype
              );

            onSelect(
              {
                ...selectedCard,
                nat: `${card?.nat}/${selectedCard?.sid}`,
                subId: card?.sid,
                otype: "andar",
              },
              data
            );
          }}

          spotsData={spotsData}
        />


        {/* =================================================
          EXISTING BAHAR CARD SECTION
      ================================================= */}

        <CardSection
          data={data}
          title="Bahar"
          cards={baharCards}
          bgColor="#FAE385"
          borderColor="orange"
          isSuspend={baharSuspend}
          isAD={true}

          onSelect={(card) => {

            const selectedCard =
              data?.sub?.find(
                (item) =>
                  item?.subtype ===
                  card?.subtype
              );

            onSelect(
              {
                ...selectedCard,
                nat: `${card?.nat}/${selectedCard?.sid}`,
                subId: card?.sid,
                otype: "bahar",
              },
              data
            );
          }}

          spotsData={spotsData}
        />
      </div>

    </div>
  );
};

export default AndarBahar;