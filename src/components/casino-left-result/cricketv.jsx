const CricketTv = ({ cards, layout, gameType }) => {
  const updateCard =
    gameType === "btable2" || gameType === "btable"
      ? cards?.slice(0, 1)
      : gameType === "war"
        ? cards?.slice(6)
        : gameType === "poker6"
          ? cards?.slice(12)
          : cards;

  console.log(updateCard, "updateCardjlksdf")
  const totalCards = updateCard?.reduce((total, item) => {
    const cardValues = Array.isArray(item) ? item : [item];

    return total + cardValues.reduce((sum, card) => {
      const value = Number(String(card).match(/^\d+/)?.[0]);

      return value >= 2 && value <= 10 ? sum + value : sum;
    }, 0);
  }, 0) || 0;

  const getCardImage = (card) => {
    if (card === "1") {
      return "https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png";
    }

    return `/v91/static/front/img/cards/${card}.jpg`;
  };

  return (
    <div className={layout ? layout : ""}>
      {gameType === "race17" && (
        <div className="race17-total-count">
          Total: {totalCards}
        </div>
      )}
      {updateCard?.length > 0 &&
        updateCard?.map((item, index) => (
          <div className="mtop-2" key={index}>
            <div className="flip-card-container">
              {typeof item === "string" ? (
                <div className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <img
                        src={getCardImage(item)}
                        alt={`card-${item}`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                item?.map((nestedCard, i) => (
                  <div className="flip-card" key={i}>
                    <div className="flip-card-inner">
                      <div className="flip-card-front">
                        <img
                          src={getCardImage(nestedCard)}
                          alt={`card-${nestedCard}`}
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default CricketTv;