import React, { useRef, useState } from "react";
import { Tab, Nav } from "react-bootstrap";
import "./LottCard.css";
import BetLock from "./BetLock";
import { useWindowWidth } from "@/hook/useWindowWidth";

const cardImages = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

const CARD_BASE_URL =
  "https://wver.sprintstaticdata.com/v238/static/front/img/lottery/cards";

const imageUrl = (card) => `${CARD_BASE_URL}/${card}.png`;

const Lottcard = ({ data, onSelect, bookBet }) => {
  const [activeKey, setActiveKey] = useState("1");
  const width = useWindowWidth();
  const [selected, setSelected] = useState(null);
  const [selectedChip, setSelectedChip] = useState(25);
  const [markedBalls, setMarkedBalls] = useState({});

  const [visibleBall, setVisibleBall] = useState({});
  const ballTimers = useRef({});

  const getGameData = (sid) => data?.sub?.find((item) => item.sid == sid);

  const bettingChips = [25, 50, 100, 200, 500, 1000];

  const handleCardClick = (item, i) => {
    if (item?.gstatus === "SUSPENDED") return;
    if (!selectedChip) return;

    const needed = Number(item?.sid) || Number(activeKey) || 1;

    // Stop if the required number of cards is already selected
    if (selected?.value?.length >= needed) return;

    const ballNumber = i + 1;

    // Show the selected ball for 5 seconds
    if (ballTimers.current[item.sid]) {
      clearTimeout(ballTimers.current[item.sid]);
    }

    setVisibleBall((prev) => ({
      ...prev,
      [item.sid]: ballNumber,
    }));

    ballTimers.current[item.sid] = setTimeout(() => {
      setVisibleBall((prev) => {
        const updated = { ...prev };
        delete updated[item.sid];
        return updated;
      });

      delete ballTimers.current[item.sid];
    }, 5000);

    const selectedValue = [...(selected?.value ?? [])];
    const count = ballNumber === 10 ? 0 : ballNumber;

    selectedValue.push(count);

    const selectedData = {
      value: selectedValue,
      clear: () => setSelected(null),
      submitButtonEnable: selectedValue.length === needed,
    };

    setSelected(selectedData);

    // Place bet when required selections are complete
    if (selectedValue.length === needed) {
      onSelect(
        {
          ...item,
          nat: `${item?.nat} ${selectedValue.join("").replaceAll(",", "")}`,
          otype: "back",
          amount: selectedChip,
          b: item?.b || 1,
        },
        data,
        null,
        selectedData
      );

      setSelected(null);
    }
  };

  const renderCardGrid = (item) => {
    const ballNumber = visibleBall[item?.sid];

    return (
      <div className="lottery-game-area">

        {/* Mobile cards */}
        <div
          className={`mobile-lottery-box lottery-box-${activeKey} ${item?.gstatus === "SUSPENDED" ? "lottery-locked" : ""
            }`}
        >
          {item?.gstatus === "SUSPENDED" && (
            <div className="lottery-bet-lock">
              <BetLock content={<div className="lock-img" />} />
            </div>
          )}

          {cardImages.map((card, i) => (
            <div
              key={i}
              className="lottery-card cursor-pointer"
              onClick={() => handleCardClick(item, i)}
            >
              <div className="position-relative lottery-card-inner">
                <img src={imageUrl(card)} alt={`Card ${card}`} />
              </div>
            </div>
          ))}

          {/* Separate ball item; does not change card wrappers */}
          {ballNumber && (
            <div className="mobile-lottery-ball">
              <img
                src={`https://cdn.926assets.com/wver/v240/static/front/img/lottery/balls/ball${ballNumber}.png`}
                alt={`Ball ${ballNumber}`}
              />
            </div>
          )}
        </div>

        {/* Random Bets - Mobile */}
        {(item?.sid == "2" || item?.sid == "3") && (
          <div
            className={`random-bets mobile-random-bets ${item?.gstatus === "SUSPENDED" ? "lottery-random-locked" : ""
              }`}
          >
            {item?.gstatus === "SUSPENDED" && (
              <div className="lottery-bet-lock">
                <BetLock content={<div className="lock-img" />} />
              </div>
            )}

            <h4>Random Bets</h4>

            <div className="random-bet-buttons">
              {[5, 10, 15, 20, 25, 50, 75].map((num) => (
                <button
                  key={num}
                  className="lottery-btn active"
                  onClick={() => {
                    if (!selectedChip) return;

                    setSelected(null);
                    let selectedValue = [];

                    if (item?.sid == "2") {
                      while (selectedValue.length < num) {
                        let pair = [
                          Math.floor(Math.random() * 10),
                          Math.floor(Math.random() * 10),
                        ];

                        const exists = selectedValue.some(
                          (p) => p.join(",") === pair.join(",")
                        );

                        if (!exists) selectedValue.push(pair);
                      }
                    }

                    if (item?.sid == "3") {
                      while (selectedValue.length < num) {
                        let triplet = [
                          Math.floor(Math.random() * 10),
                          Math.floor(Math.random() * 10),
                          Math.floor(Math.random() * 10),
                        ];

                        const exists = selectedValue.some(
                          (t) => t.join(",") === triplet.join(",")
                        );

                        if (!exists) selectedValue.push(triplet);
                      }
                    }

                    onSelect(
                      {
                        ...item,
                        nat: `${item?.nat} Random ${num}`,
                        otype: "back",
                        ucard: selectedValue,
                        type: "random",
                        amount: selectedChip,
                        b: item?.b || 1,
                      },
                      data
                    );
                  }}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="betting-chips">
          {bettingChips.map((amount) => (
            <button
              key={amount}
              type="button"
              className={`bet-chip ${selectedChip === amount ? "active" : ""
                }`}
              onClick={() => setSelectedChip(amount)}
            >
              <span>{amount}</span>
            </button>
          ))}
        </div>

        <div className="bet-place-remove-btns">
          <button type="button" className="lottery-action-btn">
            Repeat
          </button>

          <button type="button" className="lottery-action-btn">
            Clear
          </button>

          {/* <button type="button" className="lottery-action-btn">
            Remove
          </button> */}
        </div>

        {/* Desktop cards */}
        <div
          className={`lottery-box lottery-box-${item?.sid} ${item?.gstatus === "SUSPENDED" ? "lottery-locked" : ""
            }`}
        >
          {item?.gstatus === "SUSPENDED" && (
            <div className="lottery-bet-lock">
              <BetLock content={<div className="lock-img" />} />
            </div>
          )}

          {/* New parent: Cards + Ball */}
          <div className="lottery-cards-ball-wrapper">
            {/* Cards box */}
            <div className="lottery-cards-container">
              {cardImages.map((card, i) => (
                <div
                  key={i}
                  className="lottery-card cursor-pointer"
                  onClick={() => handleCardClick(item, i)}
                >
                  <div className="position-relative lottery-card-inner">
                    <img src={imageUrl(card)} alt={`Card ${card}`} />
                  </div>
                </div>
              ))}
            </div>

            {/* Ball box */}
            <div className="lottery-ball-container">
              {ballNumber && (
                <div className="lottery-ball-end">
                  <img
                    src={`https://cdn.926assets.com/wver/v240/static/front/img/lottery/balls/ball${ballNumber}.png`}
                    alt={`Ball ${ballNumber}`}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = (sid) => {
    const item = getGameData(sid);

    if (!item) {
      return <div className="p-3">No data available</div>;
    }

    return (
      <div className="lottery-content">
        {renderCardGrid(item)}

        {/* Random Bets */}
        {(sid == "2" || sid == "3") && (
          <div
            className={`random-bets desktop-random-bets ${item?.gstatus === "SUSPENDED" ? "lottery-random-locked" : ""
              }`}
          >
            {item?.gstatus === "SUSPENDED" && (
              <div className="lottery-bet-lock">
                <BetLock content={<div className="lock-img" />} />
              </div>
            )}

            <h4>Random Bets</h4>

            <div className="random-bet-buttons">
              {[5, 10, 15, 20, 25, 50, 75].map((num) => (
                <button
                  key={num}
                  className="lottery-btn active"
                  onClick={() => {
                    if (!selectedChip) return;

                    setSelected(null);
                    let selectedValue = [];

                    if (sid == "2") {
                      while (selectedValue.length < num) {
                        let pair = [];
                        while (pair.length < 2) {
                          pair.push(Math.floor(Math.random() * 10));
                        }
                        const exists = selectedValue.some(
                          (p) => p.join(",") === pair.join(",")
                        );
                        if (!exists) selectedValue.push(pair);
                      }
                    }

                    if (sid == "3") {
                      while (selectedValue.length < num) {
                        let triplet = [];
                        while (triplet.length < 3) {
                          triplet.push(Math.floor(Math.random() * 10));
                        }
                        const exists = selectedValue.some(
                          (t) => t.join(",") === triplet.join(",")
                        );
                        if (!exists) selectedValue.push(triplet);
                      }
                    }

                    onSelect(
                      {
                        ...item,
                        nat: `${item?.nat} Random ${num}`,
                        otype: "back",
                        ucard: selectedValue,
                        type: "random",
                        amount: selectedChip,
                        b: item?.b || 1,
                      },
                      data
                    );
                  }}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="worli-table p-0">
      <div className="lottcard-main">
        <Tab.Container
          activeKey={activeKey}
          onSelect={(key) => {
            setSelected(null);
            setActiveKey(key);
          }}
        >
          <Nav variant="pills" className="flex-wrap" role="tablist">
            {data?.sub?.map((tab) => {
              const count = bookBet?.bets?.filter(
                (bet) => bet?.sectionId == tab.sid
              );

              const rateMap = {
                "1": "R:10-20K",
                "2": "R:10-5K",
                "3": "R:10-3K",
              };

              const rate = rateMap[String(tab.sid)] || "";

              return (
                <Nav.Item key={tab.sid} className="nav-item">
                  <Nav.Link eventKey={tab.sid} className="nav-link">
                    <span className="lottery-tab-title">
                      {tab.nat} ({count?.length ?? 0})
                    </span>
                    <span className="lottery-tab-rate">{rate}</span>
                  </Nav.Link>
                </Nav.Item>
              );
            })}
          </Nav>

          <Tab.Content className="tab-content">
            {data?.sub?.map((tab) => (
              <Tab.Pane
                key={tab.sid}
                eventKey={tab.sid}
                className={`fade tab-pane ${tab.sid}`}
              >
                {renderContent(tab.sid)}
              </Tab.Pane>
            ))}
          </Tab.Content>
        </Tab.Container>
      </div>
    </div>
  );
};

export default Lottcard;