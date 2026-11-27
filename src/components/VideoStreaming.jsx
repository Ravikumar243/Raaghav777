import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./VideoStreaming.css";
import Flip from "./CountdownTimer";
import "../components/casino-left-result/ABSlider.css"
import "../components/casino-left-result/SliderResult.css"
import "../components/casino-left-result/race.css"
import "../components/casino-left-result/trap.css"
import "../components/casino-left-result/duskadum.css"
import "../components/casino-left-result/lottcard.css"

import {
  casinoLeftResultComponentMap,
  casinoResultComponentMap,
} from "@/libs/casinoResultComponentMap";
import CricketScorecard from "./CricketScorecard";
import { parseCards } from "@/libs/utils";
import Ball from "./casino-result/Ball";

const VideoStreaming = ({
  count,
  isTimer,
  resultScore = null,
  cards = [],
  hideLeftSection = false,
  gameEtId,
  leftCard = [],
  bookBet,
  roundId = false,
  videoTitle = "",
  timerKey,
  showVideoHeader = false,
  cmatch20Result
}) => {

  const GameResultConfig = casinoResultComponentMap?.[gameEtId];
  const GameLeftResultConfig = casinoLeftResultComponentMap?.[gameEtId];

  const [showCards, setShowCards] = useState(false);

  const resultContentRef = useRef(null);


  console.log(cmatch20Result, 'cmatch20Resultkl')
  const [resultSize, setResultSize] = useState({
    width: 0,
    height: 0,
  });

  const [showGameResult, setShowGameResult] = useState(false);
  const previousRoundId = useRef(null);
  const resultTimerRef = useRef(null);

  console.log(showGameResult, "showGameResultkjds")

  useEffect(() => {
    if (gameEtId !== "cmatch20") {
      setShowGameResult(false);
      previousRoundId.current = roundId;
      return;
    }

    if (!roundId) return;

    // First render: don't show result
    if (previousRoundId.current === null || previousRoundId.current !== roundId) {
      previousRoundId.current = roundId;

      setShowGameResult(true);

      clearTimeout(resultTimerRef.current);

      resultTimerRef.current = setTimeout(() => {
        setShowGameResult(false);
      }, 3000);
    }

    // Only show when roundId changes
    if (previousRoundId.current !== roundId) {
      previousRoundId.current = roundId;

      setShowGameResult(true);

      clearTimeout(resultTimerRef.current);

      resultTimerRef.current = setTimeout(() => {
        setShowGameResult(false);
      }, 3000);
    }

    return () => {
      clearTimeout(resultTimerRef.current);
    };
  }, [roundId, gameEtId]);




const score = cmatch20Result?.score?.split(",") || [];

const teamBOvers =
  Number(cmatch20Result?.lt) <= 3
    ? "19.5"
    : score?.[0] !== "1"
      ? "20"
      : score?.[6];

const [isLastBall, setIsLastBall] = useState(false);

useEffect(() => {
  if (teamBOvers === "19.5") {
    setIsLastBall(true);

    const timer = setTimeout(() => {
      setIsLastBall(false);
    }, 3000);

    return () => clearTimeout(timer);
  } else {
    setIsLastBall(false);
  }
}, [teamBOvers]);

  console.log(isLastBall, 'isLastBallklll')


  const hasOpenedLeftCard = Array.isArray(leftCard)
    ? leftCard.some((card) => card !== "1" && card !== 1)
    : false;


  const hasOpenedCard = Array.isArray(cards)
    ? cards.some((card) => {
      if (Array.isArray(card)) {
        return card.some((nestedCard) => nestedCard !== "1");
      }

      return card !== "1";
    })
    : false;

  // useLayoutEffect(() => {
  //   if (hasOpenedCard) {
  //     setShowCards(true);
  //   } else {
  //     setShowCards(false);
  //   }
  // }, [cards]);

  useLayoutEffect(() => {
    // DUS KA DUM -> slider depends on leftCard
    if (gameEtId === "dum10") {
      setShowCards(hasOpenedLeftCard);
      return;
    }

    // Other games -> existing cards logic
    setShowCards(hasOpenedCard);
  }, [cards, leftCard, gameEtId, hasOpenedLeftCard, hasOpenedCard]);





  useLayoutEffect(() => {
    const element = resultContentRef.current;

    if (!element) return;

    const updateSize = () => {
      const rect = element.getBoundingClientRect();

      setResultSize({
        width: rect.width,
        height: rect.height,
      });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [cards, gameEtId, leftCard]);

  const findSportExp = bookBet?.spotsData?.find(
    (item) => item?.mid === roundId
  );




  const getCardPoints = (cardStr) => {
    if (!cardStr) {
      return {
        totalCards: 0,
        totalPoints: 0,
      };
    }

    const tokens = cardStr
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    let totalCards = 0;
    let totalPoints = 0;

    tokens.forEach((token) => {
      const rank = token
        .replace(/[^0-9AJQK]/gi, "")
        .toUpperCase();

      if (rank === "1" || rank === "") return;

      totalCards++;

      if (!isNaN(rank)) {
        totalPoints += parseInt(rank, 10);
      } else {
        switch (rank) {
          case "A":
            totalPoints += 1;
            break;

          case "J":
            totalPoints += 11;
            break;

          case "Q":
            totalPoints += 12;
            break;

          case "K":
            totalPoints += 13;
            break;

          default:
            break;
        }
      }
    });

    return {
      totalCards,
      totalPoints,
    };
  };

  const mogamboTotal =
    gameEtId === "mogambo" && Array.isArray(cards)
      ? getCardPoints(cards.join(",")).totalPoints
      : 0;

  const selectedJoker = bookBet?.bets?.find(
    (item) => item?.selected?.length > 0
  );

  const isRouletteGame = [
    "roulette12",
    "roulette13",
    "roulette11",
    "ourroullete",
  ].includes(gameEtId);

  const dum10UpdatedCards = Array.isArray(leftCard)
    ? leftCard.filter((card) => card != 1)
    : [];

  const dum10Total =
    dum10UpdatedCards.length > 0
      ? parseCards(dum10UpdatedCards.join())?.reduce(
        (sum, card) => sum + card.num,
        0
      )
      : 0;

  const dum10RoundedTotal =
    dum10Total > 0 ? Math.ceil(dum10Total / 10) * 10 : 0;

  return (
    <div className="video-stream-overlay">

      {showVideoHeader && (gameEtId !== "cricketv3" || gameEtId !== "superover3") && (
        <div
          className={`video-header-overlay ${gameEtId === "race20" ? "race20-header" : ""
            } ${gameEtId === "dum10" ? "dum10-header" : ""}`}
        >
          <div className="video-header-title">
            {videoTitle}
          </div>

          {roundId && (
            <div className="video-header-round">
              Round ID: {roundId}
            </div>
          )}

          {gameEtId === "dum10" && (
            <div className="dum10-header-info">

              {/* CURRENT TOTAL + CARD NUMBER */}
              <div className="dum10-current-row">

                <div className="dum10-current-total">
                  Curr. Total:
                  <span className="dum10-total-value">
                    {dum10Total}
                  </span>
                </div>

                <div className="dum10-card-number">
                  Card #: {dum10UpdatedCards.length}
                </div>

              </div>

              {/* NEXT TOTAL */}
              <div className="dum10-next-total">
                Next Total {dum10RoundedTotal} or More
              </div>

            </div>
          )}



          {gameEtId === "race20" &&
            cards?.filter((card) => card != 1)?.length >= 0 && (
              <div className="race20-header-total-point">


                <div className="race20-header-total-box">
                  <div className="race20-header-total-title">
                    Total Cards:
                  </div>

                  <div className="race20-header-total-value">
                    {cards?.filter((card) => card != 1)?.length}
                  </div>
                </div>

                {/* TOTAL POINTS */}
                <div className="race20-header-total-box">
                  <div className="race20-header-total-title">
                    Total Points:
                  </div>

                  <div className="race20-header-total-value">
                    {parseCards(cards?.join())?.reduce(
                      (sum, card) => sum + card.num,
                      0
                    )}
                  </div>
                </div>

              </div>
            )}

        </div>

      )}
      {gameEtId === "mogambo" && (
        <h5 className="mogambo-total m-0">
          Total: {mogamboTotal}
        </h5>
      )}

      {gameEtId === "dum10" && (
        <div className="dum10-current-card-wrapper">
          <div className="dum10-current-card">

            {/* Card Back */}
            {(!Array.isArray(cards) ||
              cards.length === 0 ||
              cards.every((card) => card === "1")) && (
                <img
                  src="https://wver.sprintstaticdata.com/v239/static/front/img/cards/1.png"
                  alt="Card Back"
                  className="dum10-card-back"
                />
              )}

            {/* Current Opened Card */}
            {Array.isArray(cards) &&
              cards.length > 0 &&
              cards.some((card) => card !== "1") && (
                <img
                  src={`/v91/static/front/img/cards/${cards.find((card) => card !== "1")
                    }.jpg`}
                  alt="Current Card"
                  className="dum10-card-front"
                />
              )}

          </div>
        </div>
      )}

      {(gameEtId === "joker120" || gameEtId === "joker1") && (
        <div className="joker120-selected-joker">
          <div className="joker120-selected-joker-title">
            JOKER
          </div>

          <img
            src={
              selectedJoker?.selected
                ? `/v91/static/front/img/joker1/${selectedJoker.selected}.png`
                : `/v91/static/front/img/joker1/14.png`
            }
            alt="joker"
          />
        </div>
      )}


      {resultScore &&
        GameResultConfig &&
        (gameEtId !== "cmatch20" || showGameResult) ? (

        <GameResultConfig.component resultScore={resultScore} cmatch20Result={cmatch20Result} />
      ) : null}

      {/* {gameEtId === "cmatch20" &&
        showGameResult &&
        cmatch20Result && ( */}
      {isLastBall &&
        <Ball
          resultScore={"2 Run"}
        // isLastBall={isLastBall}
        />
      }
      {/* )} */}

      {/* {showGameResult && cmatch20Result && GameResultConfig ? (
        <GameResultConfig.component
          resultScore={resultScore}
          cmatch20Result={cmatch20Result}
        />
      ) : null} */}


      {(gameEtId === "cricketv3" || gameEtId === "superover3" || gameEtId === "superover") && (
        <CricketScorecard />
      )}

      {!hideLeftSection && GameLeftResultConfig ? (
        <div className={`casino-left-result casino-game-${gameEtId}`}>

          <div
            className={`casino-left-result-slider ${gameEtId === "lottcard"
              ? "casino-left-result-slider-open"
              : showCards
                ? "casino-left-result-slider-open"
                : "casino-left-result-slider-close"
              }`}

            style={{
              "--content-width": `${resultSize.width}px`,
              "--content-height": `${resultSize.height}px`,
            }}
          >
            <div
              ref={resultContentRef}
              className={`casino-left-result-content ${cards?.length === 1 ? "single-card-result" : ""
                }`}>
              <GameLeftResultConfig.component
                cards={cards}
                gameType={gameEtId}
                leftCard={leftCard}
                bookBet={bookBet}
                {...GameLeftResultConfig?.extraProps}
              />
            </div>

            <button
              type="button"
              className="casino-card-toggle"
              // onClick={() => {
              //   if (!hasOpenedCard) return;

              //   setShowCards((prev) => !prev);
              // }}

              onClick={() => {
                const canToggle =
                  gameEtId === "dum10"
                    ? hasOpenedLeftCard
                    : hasOpenedCard;

                if (!canToggle) return;

                setShowCards((prev) => !prev);
              }}
            >
            </button>
          </div>

        </div>
      ) : null}



      {isTimer && (
        <div
          className={
            isRouletteGame
              ? "roulette-countdown-wrapper"
              : "video-countdown-wrapper"
          }
        >
          <Flip
            key={`${gameEtId}-${timerKey}`}
            value={count}
            countdownSeconds={count}
            restartKey={`${gameEtId}-${timerKey}`}
          />
        </div>
      )}


      {/* CRICKET BOOK */}
      {gameEtId === "cmatch20" &&
        bookBet?.bets?.length > 0 &&
        findSportExp?.sdata?.length > 0 && (
          <div className="cricket20books">
            {findSportExp.sdata.map((item, index) => (
              <div key={index}>
                {item?.sid} -&gt;

                <span
                  className={
                    item?.amount > 0
                      ? "text-success"
                      : "text-danger"
                  }
                >
                  {item?.amount}
                </span>
              </div>
            ))}
          </div>
        )}
    </div>
  );
};

export default VideoStreaming;