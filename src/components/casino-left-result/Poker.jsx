const Poker = ({ cards, hidePlayerLabels = false }) => {
  const cardData = cards;
  const CARD_BACK_URL =
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/1.png";
  const getCardImage = (card) =>
    card === "1"
      ? CARD_BACK_URL
      : `/v91/static/front/img/cards/${card}.jpg`;
  return (
    <>
      <div className="d-flex flex-wrap justify-content-between">
        {!hidePlayerLabels && (
          <div>
            <h5 className="player-text">Player A</h5>
            <div className="flip-card-container">
              {cardData?.slice(0, 2)?.map((nestedCard, i) => (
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
              ))}
            </div>
          </div>
        )}
        {!hidePlayerLabels && (
          <div>
            <h5 className="player-text">Player B</h5>
            <div className="flip-card-container">
              {cardData?.slice(2, 4)?.map((nestedCard, i) => (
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
              ))}
            </div>
          </div>
        )}

      </div>

      <div className="mt-1">
        <h5 className="player-text">Board</h5>
        <div className="flip-card-container">
          {cardData?.slice(4)?.map((nestedCard, i) => (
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
          ))}
        </div>
      </div>
    </>
  );
};

export default Poker;
