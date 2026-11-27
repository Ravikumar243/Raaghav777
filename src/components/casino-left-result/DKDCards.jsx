import React, { useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { parseCards } from "@/libs/utils";

const DKDCards = ({ leftCard, cards }) => {
  const sliderRef = useRef(null);

 const settings = {
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
  variableWidth: true,

  responsive: [
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        variableWidth: true,
        arrows: true,
        infinite: false,
      },
    },
  ],
};

  const updatedCard = leftCard?.filter((card) => card != 1) || [];

  const total = parseCards(updatedCard.join())?.reduce(
    (sum, card) => sum + card.num,
    0
  );

  const roundedTotal = Math.ceil(total / 10) * 10;

  useEffect(() => {
    if (updatedCard.length > 0 && sliderRef.current) {
      sliderRef.current.slickGoTo(0);
    }
  }, [leftCard]);

  return updatedCard.length > 0 ? (
    <div className="Cards-result duskadum">
      <div className="casino-video-cards">

        {/* TOTAL */}
        {/* 
        <div className="dkd-total mb-1 mt-1">
          <div>
            <div className="d-flex">
              <div>Curr. Total:</div>
              <div className="numeric text-playerb">{total}</div>
            </div>
            <div>Card #: {updatedCard.length}</div>
          </div>
          <div>Next Total {roundedTotal} or More</div>
        </div>
        */}

        <div className="d-flex align-items-center">
          <div className="ab-cards-container">
            <div className="ms-4">

              <Slider
                ref={sliderRef}
                {...settings}
              >
                {updatedCard.map((src, index) => (
                  <div
                    key={index}
                    className="dkd-card-slide"
                  // style={{
                  //   width: 34,
                  //   margin: 0,
                  //   padding: 0,
                  // }}
                  >
                    <img
                      src={`/v91/static/front/img/cards/${src}.jpg`}
                      alt={`Card ${index}`}
                      // style={{
                      //   width: "32px",
                      //   height: "44px",
                      //   display: "block",
                      //   margin: 0,
                      //   padding: 0,
                      // }}
                      className="dkd-card-img"
                    />
                  </div>
                ))}
              </Slider>

            </div>
          </div>
        </div>

      </div>
    </div>
  ) : null;
};

export default DKDCards;