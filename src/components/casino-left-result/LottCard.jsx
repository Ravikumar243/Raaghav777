const LottCard = ({ cards, layout, gameType }) => {
  const updateCard =
    gameType === "btable2" || gameType === "btable"
      ? cards?.slice(0, 1)
      : gameType === "war"
      ? cards?.slice(6)
      : gameType === "poker6"
      ? cards?.slice(12)
      : cards;

  const getCardImage = (card) => {
    if (!card) return "";

    // Keep the existing image URL for card "1"
    if (card === "1") {
      return "https://cdn.926assets.com/wver/v240/static/front/img/lottery/cards/1.png";
    }

    // Use the new CDN URL for cards like ASS.png, KS.png, etc.
    const cardName = String(card).replace(/\.(jpg|jpeg|png)$/i, "");

    return `https://cdn.926assets.com/wver/v240/static/front/img/lottery/cards/${cardName}.png`;
  };

  return (
    <div className={layout ? layout : ""}>
      {updateCard?.length > 0 &&
        updateCard.map((item, index) => (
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

export default LottCard;