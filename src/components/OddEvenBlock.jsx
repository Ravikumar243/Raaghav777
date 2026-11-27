import React from "react";
import "./OddEvenBlock.css";
const OddEvenBlock = ({ oddValue, evenValue, lock = false, blank = false, hideLock = false, }) => {
  const oddBlank = oddValue === "—";
  const evenBlank = evenValue === "—";
  return (
    <div
      className={`odd-even ${lock ? "is-locked" : ""} ${hideLock ? "hide-lock" : ""
        }`}
    >
      {lock && !hideLock && (
        <div className="locked">
          <div className="lock-img" />
        </div>
      )}
      <div
        className={`odd common-block ${oddBlank ? "blank-box" : ""
          }`}
      >
        <b>{oddValue}</b>
      </div>

      <div
        className={`even common-block ${evenBlank ? "blank-box" : ""
          }`}
      >
        <b>{evenValue}</b>
      </div>

    </div>
  );
};

export default OddEvenBlock;
