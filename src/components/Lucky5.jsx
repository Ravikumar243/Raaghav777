import React from "react";
import "./Lucky5.css";
import BetLock from "./BetLock";

const cardIcons = {
  Black: [
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png",
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png",
  ],
  Red: [
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png",
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png",
  ],
};

const cardList = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J"];

const Lucky5 = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => data?.mid == item?.mid);
  const getSubItem = (name) => {
    const item = data?.sub?.find((s) => s.nat === name);
    if (!item) return { profitLoss: undefined };
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0) : undefined;
    return { ...item, profitLoss };
  };

  const getCardImgSrc = (card) =>
    `/v91/static/front/img/cards/${card === "1" ? "A" : card}.png`;

  const highCardItem = getSubItem("High Card");
  const lowCardItem = getSubItem("Low Card");

  const isHighCardBet = Math.abs(highCardItem?.profitLoss || 0) > 0;
  const isLowCardBet = Math.abs(lowCardItem?.profitLoss || 0) > 0;
  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  const renderOddsBox = (item, label) => {
    return (
      <div className={`lucky7odds`} key={label}>
        <div className="casino-odds text-center">{item?.b}</div>
        <div
          className={`casino-odds-box-lucky position-relative ${item?.gstatus === "SUSPENDED"
            ? "suspended-box"
            : ""
            }`}
          onClick={() => onSelect({ ...item, otype: "back" }, data)}
        >
          {item?.gstatus === "SUSPENDED" && (
            <BetLock content={<div className="lock-img" />} />
          )}
          <span className="casino-odds">{label}</span>
        </div>
        {item?.profitLoss !== undefined && (
          <div className="casino-nation-book  market-nation-book text-center mt-1">
            <span
              className={`${item?.profitLoss >= 0 ? "text-success" : "text-danger"
                } market-book mx-auto`}
            >
              {formatProfitLoss(item?.profitLoss)}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="lucky5-top-row">

        <div className="casino-box low-high-box">
          <div
            className={`lucky7low low-odds ${lowCardItem?.gstatus === "SUSPENDED" ? "suspended" : ""
              }`}
          >
            <div className="casino-odds text-center">
              {lowCardItem?.b}
            </div>

            <div
              className="casino-odds-box-lucky position-relative"
              onClick={() => {
                if (lowCardItem?.gstatus === "SUSPENDED") return;
                if (isHighCardBet) return;

                onSelect(
                  { ...lowCardItem, otype: "back" },
                  data
                );
              }}
            >
              {lowCardItem?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}

              <span className="casino-odds">
                Low Card
              </span>
            </div>

            {lowCardItem?.profitLoss !== undefined && (
              <div className="casino-nation-book market-nation-book text-center">
                <span
                  className={`${lowCardItem?.profitLoss >= 0
                    ? "text-success"
                    : "text-danger"
                    } market-book mx-auto`}
                >
                  {formatProfitLoss(lowCardItem?.profitLoss)}
                </span>
              </div>
            )}
          </div>

          {/* Center Card */}
          <div className={`lucky7 lucky7-card `}>
            <img
              src={getCardImgSrc("6")}
              alt="Card"
            />
          </div>

          {/* High Card */}
          <div className={`lucky7high high-odds ${highCardItem?.gstatus === "SUSPENDED" ? "suspended" : ""}`}>
            <div className="casino-odds text-center">
              {highCardItem?.b}
            </div>

            <div
              className={`casino-odds-box-lucky  position-relative 
                }`}
              onClick={() => {
                if (highCardItem?.gstatus === "SUSPENDED") return;
                if (isLowCardBet) return;

                onSelect(
                  { ...highCardItem, otype: "back" },
                  data
                );
              }}
            >
              {highCardItem?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}

              <span className="casino-odds">
                High Card
              </span>
            </div>

            {highCardItem?.profitLoss !== undefined && (
              <div className="casino-nation-book market-nation-book text-center">
                <span
                  className={`${highCardItem?.profitLoss >= 0
                    ? "text-success"
                    : "text-danger"
                    } market-book mx-auto`}
                >
                  {formatProfitLoss(highCardItem?.profitLoss)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="casino-table-box">

          <div className={`lucky7-extra-bets-item-container ${highCardItem?.gstatus === "SUSPENDED" ? "suspended" : ""}`}>
            <div className="lucky7-extra-bets-item">
              {renderOddsBox(getSubItem("Even"), "Even")}
            </div>

          </div>
          <div className={`lucky7-extra-bets-item-container ${highCardItem?.gstatus === "SUSPENDED" ? "suspended" : ""}`}>
            <div className="lucky7-extra-bets-item">
              {renderOddsBox(getSubItem("Odd"), "Odd")}
            </div>
          </div>


          <div
            className={`lucky7-extra-bets-item-container ${getSubItem("Black")?.gstatus === "SUSPENDED"
              ? "suspended"
              : ""
              }`}
          >
            <div className="lucky7-extra-bets-item">
              {(() => {
                const item = getSubItem("Black");

                return (
                  <div className="lucky7odds">
                    <div className="casino-odds text-center">
                      {item?.b}
                    </div>

                    <div
                      className={`casino-odds-box-lucky position-relative ${item?.gstatus === "SUSPENDED"
                        ? "suspended"
                        : ""
                        }`}
                      onClick={() => {
                        if (item?.gstatus === "SUSPENDED") return;

                        onSelect(
                          { ...item, otype: "back" },
                          data
                        );
                      }}
                    >
                      {item?.gstatus === "SUSPENDED" && (
                        <BetLock
                          content={<div className="lock-img" />}
                        />
                      )}

                      <span className="casino-odds">
                        {cardIcons.Black.map((icon, i) => (
                          <span
                            className="card-icon"
                            key={i}
                          >
                            <img
                              src={icon}
                              alt="card-suit"
                              className="lucky5-suit-icon"
                            />
                          </span>
                        ))}
                      </span>
                    </div>

                    {item?.profitLoss !== undefined && (
                      <div className="casino-nation-book market-nation-book text-center">
                        <span
                          className={`${item?.profitLoss >= 0
                            ? "text-success"
                            : "text-danger"
                            } market-book mx-auto`}
                        >
                          {formatProfitLoss(item?.profitLoss)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>


          <div
            className={`lucky7-extra-bets-item-container ${getSubItem("Red")?.gstatus === "SUSPENDED"
              ? "suspended"
              : ""
              }`}
          >
            <div className="lucky7-extra-bets-item">
              {(() => {
                const item = getSubItem("Red");

                return (
                  <div className="lucky7odds">
                    <div className="casino-odds text-center">
                      {item?.b}
                    </div>

                    <div
                      className={`casino-odds-box-lucky position-relative ${item?.gstatus === "SUSPENDED"
                        ? "suspended"
                        : ""
                        }`}
                      onClick={() => {
                        if (item?.gstatus === "SUSPENDED") return;

                        onSelect(
                          { ...item, otype: "back" },
                          data
                        );
                      }}
                    >
                      {item?.gstatus === "SUSPENDED" && (
                        <BetLock
                          content={<div className="lock-img" />}
                        />
                      )}

                      <span className="casino-odds">
                        {cardIcons.Red.map((icon, i) => (
                          <span
                            className="card-icon"
                            key={i}
                          >
                            <img
                              src={icon}
                              alt="card-suit"
                              className="lucky5-suit-icon"
                            />
                          </span>
                        ))}
                      </span>
                    </div>

                    {item?.profitLoss !== undefined && (
                      <div className="casino-nation-book market-nation-book text-center">
                        <span
                          className={`${item?.profitLoss >= 0
                            ? "text-success"
                            : "text-danger"
                            } market-book mx-auto`}
                        >
                          {formatProfitLoss(item?.profitLoss)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>






          {/* <div className="casino-table-right-box">
            {["Red", "Black"].map((color) => {
              const item = getSubItem(color);

              return (
                <div className="lucky7odds" key={color}>

                  <div className="casino-odds text-center">
                    {item?.b}
                  </div>

                  <div
                    className="casino-odds-box-lucky back casino-odds-box-theme position-relative"
                    onClick={() =>
                      onSelect(
                        { ...item, otype: "back" },
                        data
                      )
                    }
                  >
                    {item?.gstatus === "SUSPENDED" && (
                      <BetLock
                        content={
                          <div className="lock-img" />
                        }
                      />
                    )}

                    <span className="casino-odds">
                      {cardIcons[color].map(
                        (icon, i) => (
                          <span
                            className="card-icon ms-1"
                            key={i}
                          >
                            <span
                              className={`card-${color.toLowerCase()}`}
                            >
                              {icon}
                            </span>
                          </span>
                        )
                      )}
                    </span>
                  </div>

                  {item?.profitLoss !== undefined && (
                    <div className="casino-nation-book market-nation-book text-center">
                      <span
                        className={`${item?.profitLoss >= 0
                          ? "text-success"
                          : "text-danger"
                          } market-book mx-auto`}
                      >
                        {formatProfitLoss(
                          item?.profitLoss
                        )}
                      </span>
                    </div>
                  )}

                </div>
              );
            })}
          </div> */}

        </div>

      </div>
      <div className="mt-3 mx-auto w-100 bg-table-row">
        <div className="casino-odds w-100 text-center">
          {getSubItem("Card 1")?.b}
        </div>
        <div className="d-flex justify-content-center gap-2 flex-wrap">
          {cardList.map((card) => {
            const item = getSubItem(`Card ${card}`);
            return (
              <div
                className={`card-odd-box cursor-pointer ${item?.gstatus === "SUSPENDED" ? "suspended" : ""
                  }`}
                key={card}
                onClick={() => onSelect({ ...item, otype: "back" }, data)}
              >
                <div className="position-relative">
                  {item?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <img src={getCardImgSrc(card)} alt={`Card ${card}`} />
                </div>
                {item?.profitLoss !== undefined && (
                  <div className="casino-nation-book  market-nation-book text-center">
                    <span
                      className={`${item?.profitLoss >= 0 ? "text-success" : "text-danger"
                        } market-book mx-auto`}
                    >
                      {formatProfitLoss(item?.profitLoss)}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Lucky5;
