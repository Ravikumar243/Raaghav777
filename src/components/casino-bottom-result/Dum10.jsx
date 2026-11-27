"use client";

import React, { useMemo, useState } from "react";
import "./casino-bottom-result.css";

const Dum10 = ({ data }) => {
  const [startIndex, setStartIndex] = useState(0);
  

  if (!data) return null;

  const { card = "", ename = "", rdesc = "" } = data;

  const cards = card
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1");

  // Last card stays fixed on right side
  const sliderCards = cards.slice(0, -1);
  const rightCard = cards[cards.length - 1] || null;

  const isMobile =
    typeof window !== "undefined" && window.innerWidth <= 600;

  const MOVE_COUNT = isMobile ? 4 : 5;
  const VISIBLE_CARDS = isMobile ? 4 : 13;

  const maxStartIndex = Math.max(
    0,
    sliderCards.length - VISIBLE_CARDS
  );

  const canGoPrevious = startIndex > 0;
  const canGoNext = startIndex < maxStartIndex;

  const visibleCards = useMemo(() => {
    return sliderCards.slice(
      startIndex,
      startIndex + VISIBLE_CARDS
    );
  }, [sliderCards, startIndex]);

  const handlePrevious = () => {
    setStartIndex((prev) =>
      Math.max(0, prev - MOVE_COUNT)
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      Math.min(maxStartIndex, prev + MOVE_COUNT)
    );
  };

  const descParts = rdesc.split("#");

  const descItems = [
    { label: "Card", value: descParts[0] || "" },
    { label: "Curr. Total", value: descParts[1] || "" },
    { label: "Total", value: descParts[2] || "" },
    { label: "Odd/Even", value: descParts[3] || "" },
    { label: "Red/Black", value: descParts[4] || "" },
  ];

  const getCardImage = (code) =>
    `/v91/static/front/img/cards/${code}.jpg`;

  return (
    <div className="dum10-result">

      {/* ================= CARDS ================= */}
      <div className="dum10-cards-row">

        {/* LEFT ARROW */}
        <button
          type="button"
          className="dum10-slider-arrow"
          onClick={handlePrevious}
          disabled={!canGoPrevious}
          aria-label="Previous cards"
        >
          ‹
        </button>

        {/* CARD VIEWPORT */}
        <div className="dum10-slider-viewport">
          <div className="dum10-slider-track">
            {visibleCards.map((card, index) => (
              <div
                key={`${card}-${startIndex + index}`}
                className="dum10-card"
              >
                <img
                  src={getCardImage(card)}
                  alt={`Card ${startIndex + index + 1}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT ARROW */}
        <button
          type="button"
          className="dum10-slider-arrow"
          onClick={handleNext}
          disabled={!canGoNext}
          aria-label="Next cards"
        >
          ›
        </button>

        {/* FIXED RIGHT CARD */}
        {rightCard && (
          <div className="dum10-right-card">
            <img
              src={getCardImage(rightCard)}
              alt="Right Card"
            />
          </div>
        )}
      </div>

      {/* ================= DESCRIPTION ================= */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {descItems.map((item, idx) => (
              <div
                key={idx}
                className="casino-result-desc-item"
              >
                <div>{item.label}</div>
                <div>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dum10;