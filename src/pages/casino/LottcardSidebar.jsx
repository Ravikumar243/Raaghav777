import React from "react";
import "./LottcardSidebar.css";

const LottcardSidebar = ({
  lastResultData,
  onResultClick,
  onRepeat,
  onClear,
  onRemove,
  bookBet, // ← yeh prop add kiya
}) => {
  const results = Array.isArray(lastResultData?.res)
    ? lastResultData.res
    : [];

  const bets = Array.isArray(bookBet?.bets) ? bookBet.bets : [];

  return (
    <aside className="lottcard-sidebar">

      {/* =========================================
          CARD RESULT
      ========================================= */}
      <div className="lottcard-result-cards">
        <div className="lottcard-result-card">
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/lottery/cards/1.png"
            alt="Card"
          />
        </div>
        <div className="lottcard-result-card">
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/lottery/cards/1.png"
            alt="Card"
          />
        </div>
        <div className="lottcard-result-card">
          <img
            src="https://wver.sprintstaticdata.com/v238/static/front/img/lottery/cards/1.png"
            alt="Card"
          />
        </div>
      </div>

      {/* =========================================
          LAST RESULTS
      ========================================= */}
      <div className="lottcard-last-results">
        <div className="lottcard-last-results-title">LAST RESULTS</div>

        <div className="lottcard-results-grid">
          {results.length > 0 ? (
            results
              .slice(0, 10)
              .flatMap((result) => {
                const value =
                  result?.result ??
                  result?.res ??
                  result?.nat ??
                  result?.r ??
                  result?.win ??
                  "";

                let values = [];

                if (typeof value === "string") {
                  values = value.trim().split(/\s+/);
                } else if (Array.isArray(value)) {
                  values = value;
                } else {
                  values = [value];
                }

                return values.map((number) => ({
                  value: number,
                  mid: result?.mid,
                }));
              })
              .map((item, index) => (
                <button
                  type="button"
                  className="lottcard-result-number"
                  key={`${item.mid}-${index}`}
                  onClick={() => {
                    if (item?.mid) {
                      onResultClick?.(item.mid);
                    }
                  }}
                >
                  {typeof item.value === "object" ? "-" : item.value}
                </button>
              ))
          ) : (
            <div className="lottcard-no-result">No Results</div>
          )}
        </div>
      </div>

      {/* =========================================
          BUTTONS
      ========================================= */}
      <div className="lottcard-sidebar-buttons">
        <button type="button" onClick={onRepeat}>
          Repeat
        </button>
        <button type="button" onClick={onClear}>
          Clear
        </button>
        <button type="button" onClick={onRemove}>
          Remove
        </button>
      </div>

      {/* =========================================
          MY BETS  (video jaisa)
      ========================================= */}
      <div className="lottcard-my-bets">
        <div className="lottcard-my-bets-title">MY BETS</div>

        <div className="lottcard-my-bets-list">
          {bets.length > 0 ? (
            bets.map((bet, index) => (
              <div className="lottcard-bet-item" key={index}>
                <span className="lottcard-bet-name">
                  {bet?.sectionName || bet?.nat || "-"}
                </span>
                <span className="lottcard-bet-amount">
                  {bet?.amount ?? 0}
                </span>
              </div>
            ))
          ) : (
            <div className="lottcard-no-bets">No Bets</div>
          )}
        </div>
      </div>

    </aside>
  );
};

export default LottcardSidebar;