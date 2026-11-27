import React from "react";
import BetLock from "./BetLock";
import "./CasinoBetBox.css";

const CasinoBetBox = ({
  value = 0,
  type = "back",
  suspended = false,
  onClick,
  className = "",
}) => {
  return (
    <div
      className={`casino-bet-box ${
        type === "back"
          ? "casino-bet-box-back"
          : "casino-bet-box-lay"
      } ${className}`}
      onClick={() => {
        if (!suspended && onClick) {
          onClick();
        }
      }}
    >
      {suspended ? (
        <BetLock
          className="casino-bet-lock"
          content={<div className="casino-lock-img" />}
        />
      ) : (
        value
      )}
    </div>
  );
};

export default CasinoBetBox;