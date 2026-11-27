import { filterBySkip8Push9, splitCards } from "@/libs/utils";

const Player = ({
  cards = [],
  title,
  initialFirst,
  labels,
  gameType,
  hideTitle = false,
  bookBet,
  hidePlayerLabels = false,
}) => {


  const CARD_BACK_URL =
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png";


  if (
    gameType === "poison" ||
    gameType === "poison20" ||
    gameType === "joker20"
  ) {
    const poisonCards = Array.isArray(cards) ? cards : [];

    const CARD_BACK_URL =
      "https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png";

    return (
      <div
        className="poison-result"
        data-game-type={gameType}
      >
        {!hideTitle && (
          <div className="poison-result-title">
            {title}
          </div>
        )}

        {/* FIRST CARD */}
        {poisonCards[0] && (
          <div className="poison-main-card">
            <img
              src={
                poisonCards[0] === "1"
                  ? CARD_BACK_URL
                  : `/v91/static/front/img/cards/${poisonCards[0]}.jpg`
              }
              alt={`card-${poisonCards[0]}`}
            />
          </div>
        )}

        {/* REMAINING POISON CARDS */}
        <div className="poison-result-cards">
          {poisonCards.slice(1).map((card, index) => {
            const column = Math.floor(index / 2);
            const row = index % 2;

            return (
              <div
                className="poison-result-card"
                key={`${card}-${index}`}
                style={{
                  gridColumn: column + 1,
                  gridRow: row + 1,
                }}
              >
                <img
                  src={
                    card === "1"
                      ? CARD_BACK_URL
                      : `/v91/static/front/img/cards/${card}.jpg`
                  }
                  alt={`card-${card}`}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  let updateCard =
    gameType === "teen8"
      ? filterBySkip8Push9(cards)
      : cards;


  const allOneCard = updateCard?.every(
    (c) => c === "1"
  );


  const cardData = splitCards(
    updateCard,
    title,
    initialFirst,
    labels
  );


  if (gameType === "joker120" && allOneCard) {

    cardData["Player A"].pop();
  }


  // =========================================================
  // RACE 2 RESULT
  // =========================================================
  if (gameType === "race2") {
    return (
      <div className="race2-result">

        {cardData &&
          Object.keys(cardData).map((item, index) => {

            const playerCards = Array.isArray(cardData?.[item])
              ? cardData[item]
              : [];

            // Only show opened cards.
            // "1" is normally card-back, so don't show it here.
            const openedCards = playerCards.filter(
              (card) => card && card !== "1"
            );

            return (
              <div
                className={`race2-player race2-player-${index + 1}`}
                key={`${item}-${index}`}
              >

                {/* PLAYER TITLE */}
                {!hideTitle && !hidePlayerLabels && (
                  <div className="race2-player-title">
                    {item}
                  </div>
                )}

                {/* OPENED CARDS */}
                {openedCards.length > 0 && (
                  <div className="race2-player-cards">
                    {openedCards.map((card, cardIndex) => (
                      <img
                        key={`${card}-${cardIndex}`}
                        className="race2-card"
                        src={`/v91/static/front/img/cards/${card}.jpg`}
                        alt={`card-${card}`}
                      />
                    ))}
                  </div>
                )}

              </div>
            );
          })}

      </div>
    );
  }


  if (gameType === "teen9" || gameType === "teen8" || gameType==="teen120") {
    return (
      <div className="teen9-result">
        {cardData &&
          Object.keys(cardData).map((item, index) => (
            <div
              className="teen9-result-player"
              key={`${item}-${index}`}
            >
              {/* PLAYER NAME */}
              {!hideTitle && !hidePlayerLabels && (
                <div className="teen9-result-title">
                  {item}
                </div>
              )}

              {/* CARDS */}
              <div className="teen9-result-cards">
                {cardData?.[item]?.map((nestedCard, i) => (
                  <img
                    key={`${nestedCard}-${i}`}
                    className="teen9-result-card"
                    src={
                      nestedCard === "1"
                        ? CARD_BACK_URL
                        : `/v91/static/front/img/cards/${nestedCard}.jpg`
                    }
                    alt={`card-${nestedCard}`}
                  />
                ))}
              </div>
            </div>
          ))}
      </div>
    );
  }

  return (
    <>


      {cardData &&
        Object.keys(cardData)?.map(
          (item, index) => {

            const isJoker120 = gameType === "joker120" || gameType === "joker1";

            const isTeenpatti =
              gameType === "teen" ||
              gameType === "teen20" ||
              gameType === "teen20v1" ||
              gameType === "teen62" ||
              gameType === "teen20c" ||
              gameType === "teen41" ||
              gameType === "teen42" ||
              gameType === "teen33" ||
              gameType === "teen32" ||
              gameType === "teen9" ||
              gameType === "teen6" ||
              gameType === "patti2" ||
              gameType === "teenmuf" ||
              gameType === "teen20b" ||
              gameType === "teen3" ||
              gameType === "teensin" ||
              gameType === "teen1" ||
              gameType === "pteen" ||
              gameType === "pteen20" 



            return (
              <div
                className={
                  isTeenpatti
                    ? `teenpatti-player-row teenpatti-player-${index + 1}`
                    : isJoker120
                      ? `joker120-player-row joker120-player-${index + 1}`
                      : initialFirst && index === 0
                        ? "joker-card"
                        : "mt-1"
                }
                key={index}
              >
                {!hideTitle &&
                  !hidePlayerLabels && (
                    <h5
                      className={
                        initialFirst &&
                          index === 0
                          ? "text-playerb"
                          : ""
                      }
                    >
                      {item}
                    </h5>
                  )}

                {cardData?.[item]?.map((nestedCard, i) => {
                  return (
                    <img
                      key={i}
                      className={
                        isTeenpatti
                          ? "teenpatti-card"
                          : isJoker120
                            ? "joker120-card"
                            : ""
                      }
                      src={
                        (isTeenpatti || isJoker120) && nestedCard === "1"
                          ? CARD_BACK_URL
                          : `/v91/static/front/img/cards/${nestedCard}.jpg`
                      }
                      alt={`card-${nestedCard}`}
                    />
                  );
                })}
              </div>
            );
          }
        )}
    </>
  );
};

export default Player;