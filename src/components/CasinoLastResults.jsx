import React from "react";
import "./CasinoLastResults.css";
import { useWindowWidth } from "@/hook/useWindowWidth";
import { useNavigate } from "react-router-dom";

const redNumbers = [
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
];
const getColor = (num) => {
  if (num === 0) return "green";
  return redNumbers.includes(num) ? "red" : "black";
};
const CasinoLastResults = ({
  results = [],
  displayValue,
  onClick,
  gameEtId,
  className
}) => {
  const width = useWindowWidth();
  const navigation = useNavigate();

  const isRoulette = [
    "roulette12",
    "roulette13",
    "roulette11",
    "ourroullete",
  ].includes(gameEtId);

  return (
    <div className={`casino-last-results ${className} ${gameEtId}`}>
      {isRoulette
        ? results.map((item, index) => {
          const number = Number(item?.win);
          const isLast = index === results.length - 1;

          return (
            <span
              key={index}
              className={`result result-${index} ${displayValue?.square ? "square-design" : ""
                } ${isLast ? "view-all-btn" : ""}`}
              style={{
                background: isLast
                  ? "var(--app-last-box-result-bg)"
                  : getColor(number) === "red"
                    ? "#c8102e"
                    : getColor(number) === "green"
                      ? "#008000"
                      : "#080d12",
                color: "#fff",
              }}
              onClick={() => {
                if (isLast) {
                  navigation(`/casino-results?type=${gameEtId}`);
                } else {
                  onClick(item?.mid);
                }
              }}
            >
              {isLast ? "..." : item?.win}
            </span>
          );
        })
        : results.map((item, index) => {
          const isLast = index === results.length - 1;

          return (
            <span
              key={index}
              className={`result result-${index} ${displayValue?.square ? "square-design" : ""
                } ${isLast ? "view-all-btn" : ""}`}
              style={{
                color: isLast
                  ? "#fff"
                  : (displayValue?.all
                    ? displayValue?.all?.color
                    : displayValue?.[item?.win]?.color) ?? "#fff",
              }}
              onClick={() => {
                if (isLast) {
                  navigation(`/casino-results?type=${gameEtId}`);
                } else {
                  onClick(item?.mid);
                }
              }}
            >
              {isLast ? (
                "..."
              ) : displayValue?.icon ? (
                <img
                  src={displayValue?.icon?.replace("{count}", item?.win)}
                  alt={item?.win}
                  style={{ height: "30px" }}
                />
              ) : displayValue?.[item?.win]?.icon ? (
                <img
                  src={displayValue?.[item?.win]?.icon}
                  alt={item?.win}
                  style={{ height: "30px" }}
                />
              ) : displayValue?.all ? (
                displayValue?.all?.label
              ) : (
                displayValue?.[item?.win]?.label ??
                displayValue?.[item?.win] ??
                item?.win
              )}
            </span>
          );
        })}
    </div>
  );
};

export default CasinoLastResults;
