import React, { useEffect, useState } from "react";
import "./Baccarat.css";
import { Chart } from "react-google-charts";
import BetLock from "./BetLock";
import { calculateExposure } from "./casinoExposure";

const Baccarat = ({ data, chartData, onSelect, bookBet, gameEtId }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const COLORS = ["blue-main", "blue-main", "green", "red", "red"];
  const PRIMARY_BETS = [
    "Player Pair",
    "Player",
    "Tie",
    "Banker",
    "Banker Pair",
  ];

  const [isMobile, setIsMobile] = useState(false);
  const [showStats, setShowStats] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);


  // ✅ Google Charts requires array format, not object
  const pieData = [
    ["Bet", "Count"],
    ["Player", Number(chartData?.p ?? 0)],
    ["Banker", Number(chartData?.b ?? 0)],
    ["Tie", Number(chartData?.t ?? 0)],
  ];

  const pieOptions = {
    is3D: true,
    pieHole: 0,
    backgroundColor: "transparent",

    colors: [
      "#005BAC",
      "#B5212A",
      "#2E9649",
    ],

    legend: {
      position: "none",
    },

    chartArea: {
      left: 0,
      top: 0,
      width: "100%",
      height: "100%",
    },

    pieSliceText: "percentage",

    pieSliceTextStyle: {
      color: "#fff",
      fontSize: 9,
    },
  };
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  const cardList = data?.card?.split(",").filter(Boolean) ?? [];
  const hands = { Player: [], Banker: [] };

  cardList.forEach((card, index) => {
    const role = index % 2 === 0 ? "Player" : "Banker";
    if (hands[role].length === 2 && card === "1") return;
    hands[role].push(card);
  });
  hands.Player.reverse();

  const renderBox = (item, className = "dark") => {
    const isMainBet = ["Player", "Banker"].includes(item?.nat);

    const hand = hands?.[item?.nat] || [];

    // ✅ Better logic from the second code
    const spot = spotsData?.sdata?.find(
      (d) => String(d?.sid) === String(item?.sid)
    );

    const profitLoss =
      spot?.amount !== undefined
        ? spot.amount
        : calculateExposure(item, data?.sub, bookBet?.bets);

    const isTie = item?.nat === "Tie";

    const CARD_BACK_URL =
      "https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png";

    const getCardImage = (card) => {
      return card === "1"
        ? CARD_BACK_URL
        : `/v91/static/front/img/cards/${card}.jpg`;
    };

    return (
      <div
        className={`baccarat-other-odd-box-container ${isTie ? "baccarat-tie-container" : ""
          }`}
        key={item?.nat}
      >
        <div
          className={`box box-baccarat ${className} ${item?.gstatus === "SUSPENDED" ? "baccarat-suspended" : ""
            } position-relative cursor-pointer`}
          onClick={() => onSelect({ ...item, otype: "back" }, data)}
        >
          {item?.gstatus === "SUSPENDED" && (
            <BetLock
              content={<div className="lock-img" />}
              className="bet-lock"
            />
          )}


            <div className={`box-baccarat-player ${gameEtId}`}>
              {gameEtId === "baccarat" ? (
                <>
                  <span className="baccarat-bet-name">{item?.nat}</span>
                  <span className="baccarat-bet-odds">
                    {`${item?.b ?? "-"}:1`}
                  </span>
                </>
              ) : (
                <span>
                  {item?.nat} {`${item?.b ?? "-"}:1`}
                </span>
              )}
            </div>

    

          {isMainBet && hand.length > 0 && (
            <div className="baccarat-cards">
              {hand.map((card, idx) => {
                const shouldRotate =
                  hand.length > 2 &&
                  idx === (item?.nat === "Player" ? 0 : 2);

                return (
                  <img
                    key={idx}
                    src={getCardImage(card)}
                    className={
                      shouldRotate
                        ? `rotate-${item?.nat.toLowerCase()}`
                        : ""
                    }
                    alt={card === "1" ? "Card Back" : card}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* ✅ Show bet amount / exposure */}
        {profitLoss !== undefined && profitLoss !== null && (
          <div className="casino-nation-book text-center">
            <span
              className={`${profitLoss >= 0 ? "text-success" : "text-danger"
                } market-book mx-auto`}
            >
              {formatProfitLoss(profitLoss)}
            </span>
          </div>
        )}
      </div>
    );
  };

  const primaryOdds = PRIMARY_BETS.map(
    (name) => data?.sub?.find((item) => item?.nat === name) || {}
  );

  const additionalOdds =
    data?.sub?.filter((item) => !PRIMARY_BETS.includes(item?.nat)) || [];

  return (
    <div className="stats-container">


      <div className="baccarat-odds-container">

        {/* TOP BETS */}
        <div
          className={`odds-grid ${additionalOdds.length === 5
            ? "odds-grid-five"
            : "odds-grid-four"
            }`}
        >
          {additionalOdds.map((item) => renderBox(item))}
        </div>

        {/* MAIN BETS */}
        <div className="baccarat-main-odds">
          {primaryOdds.map((item, idx) =>
            renderBox(item, COLORS[idx] || "dark")
          )}
        </div>

      </div>


      <div className="baccarat-graph text-center">

        <div className="pie-chart-section">


          <h4
            className="stats-toggle-title"
            onClick={() => setShowStats((prev) => !prev)}
          >
            STATISTICS
            <span className={`stats-arrow ${showStats ? "open" : ""}`}>▼</span>
          </h4>

          {/* Show / Hide pie chart */}
          {showStats && (
            <>
              {/* CUSTOM LEGEND */}
              <div className="baccarat-chart-legend">
                <div className="baccarat-legend-item">
                  <span className="baccarat-legend-dot player-dot"></span>
                  <span>Player</span>
                </div>

                <div className="baccarat-legend-item">
                  <span className="baccarat-legend-dot banker-dot"></span>
                  <span>Banker</span>
                </div>

                <div className="baccarat-legend-item">
                  <span className="baccarat-legend-dot tie-dot"></span>
                  <span>Tie</span>
                </div>
              </div>

              {/* PIE CHART */}
              <div className="baccarat-pie-chart">
                <Chart
                  chartType="PieChart"
                  width="100%"
                  height={isMobile ? "150px" : "90px"}
                  data={pieData}
                  options={pieOptions}
                />
              </div>
            </>
          )}

        </div>
      </div>

    </div>
  );
};

export default Baccarat;
