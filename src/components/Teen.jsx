import React from "react";
import "./Teen.css";
import BetLock from "./BetLock";
import { calculateExposure } from "./casinoExposure";


const Teen = ({ data, onSelect, bookBet }) => {
  const subData = data?.sub;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getSpotAmount = (item, nat) => {
    if (!spotsData?.sdata) return null;

    return spotsData.sdata.find((spot) => {
      // First preference: exact nat/string match
      if (nat && spot?.nat) {
        return (
          String(spot.nat).trim().toLowerCase() ===
          String(nat).trim().toLowerCase()
        );
      }

      // Fallback: sid match if available
      if (item?.sid && spot?.sid) {
        return String(spot.sid) === String(item.sid);
      }

      return false;
    });
  };

  const getCardExposure = (card, odds) => {
    if (!card || !odds) return undefined;

    const runner = {
      ...card,
      sid: card.sid,       // Parent card ID
      subId: odds.sid,     // Selected Odd/Even ID
    };

    return calculateExposure(
      runner,
      subData,
      bookBet?.bets
    );
  };

  const getPlayerData = (name, subtype) =>
    subData?.find((s) => s.nat === name && s.subtype === subtype);

  const getCardOdds = () =>
    subData?.filter((s) => s.subtype === "oddeven").sort((a, b) => a.sr - b.sr);

  const getBet = (item) => {
    if (!item) return { profitLoss: undefined };

    const bets = bookBet?.bets || [];

    const matchingBets = bets.filter(
      (bet) => bet.sectionId == item?.sid
    );

    if (matchingBets.length > 0) {
      const totalExposure = matchingBets.reduce(
        (sum, bet) => sum - Number(bet.amount),
        0
      );

      return {
        ...item,
        profitLoss: totalExposure,
      };
    }

    return {
      ...item,
      profitLoss: undefined,
    };
  };

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };

  const renderMobileBetCell = (item, type, otype, playerName) => {
    const isSuspended = item?.gstatus === "SUSPENDED";

    // Match P/L using exact nat string
    // Example:
    // Player A Main
    // Player B Main
    // Player A Consecutive
    // Player B Consecutive
    const spot = getSpotAmount(
      item,
      `${playerName} ${type}`
    );

    return (
      <div
        className={`mobile-bet-cell ${otype === "back"
          ? "mobile-back-cell"
          : "mobile-lay-cell"
          } position-relative`}
        onClick={() => {
          if (isSuspended) return;

          onSelect(
            {
              ...item,
              otype,
              nat: `${item?.nat} ${type}`,
            },
            item
          );
        }}
      >
        {isSuspended ? (
          <BetLock
            content={<div className="lock-img" />}
          />
        ) : (
          <>
            {/* ODDS */}
            {item?.[otype === "back" ? "b" : "l"] || 0}

            {/* PROFIT / LOSS */}

          </>
        )}
      </div>
    );
  };

  const renderCardRow = (type) => {
    return (
      <div className="casino-card-data-row">
        <div className="casino-card-label">
          {type}
        </div>

        {getCardOdds()?.map((c, i) => {
          const oddEvenData = c?.odds?.find(
            (item) =>
              item?.nat?.toLowerCase() === type.toLowerCase()
          );

          const isSuspended =
            String(c?.gstatus || "").trim().toUpperCase() ===
            "SUSPENDED";

          const exposure = getCardExposure(c, oddEvenData);

          return (

            <div
              key={i}
              className={`casino-card-odd-even-cell back-cell position-relative ${isSuspended ? "teen-card-suspended" : ""
                }`}
              // onClick={() => {
              //   if (isSuspended || !oddEvenData) return;

              //   onSelect(
              //     {
              //       ...c,
              //       nat: `${c?.nat} - ${oddEvenData?.nat}`,
              //       subId: oddEvenData?.sid,
              //       b: oddEvenData?.b,
              //       otype: "back",
              //     },
              //     data
              //   );
              // }}
              onClick={() => {
                if (isSuspended || !oddEvenData) return;

                console.log("CARD BET DEBUG:", {
                  cardName: c?.nat,
                  cardSid: c?.sid,
                  cardSr: c?.sr,
                  oddEvenName: oddEvenData?.nat,
                  oddEvenSid: oddEvenData?.sid,
                  oddEvenBack: oddEvenData?.b,
                  selectedMarket: data?.mid,
                  fullCardData: c,
                  selectedOddsData: oddEvenData,
                });

                onSelect(
                  {
                    ...c,
                    nat: `${c?.nat} - ${oddEvenData?.nat}`,
                    subId: oddEvenData?.sid,
                    b: oddEvenData?.b,
                    otype: "back",
                  },
                  data
                );
              }}
            >
              {isSuspended && (
                <div className="teen-card-lock">
                  <BetLock content={<div className="lock-img" />} />
                </div>
              )}

              <div className="casino-card-bet-content">
                {!isSuspended && (
                  <span className="casino-card-odds">
                    {oddEvenData?.b ?? 0}
                  </span>
                )}

                {exposure !== undefined && exposure !== null && (
                  <span
                    className={`casino-card-profit-loss ${Number(exposure) >= 0
                      ? "text-success"
                      : "text-danger"
                      }`}
                  >
                    {formatProfitLoss(exposure)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const playerA = getPlayerData("Player A", "teen");
  const playerB = getPlayerData("Player B", "teen");
  const playerACon = getPlayerData("Player A", "con");
  const playerBCon = getPlayerData("Player B", "con");

  const playerAMainBet = getBet(playerA);
  const playerBMainBet = getBet(playerB);

  const playerAConBet = getBet(playerACon);
  const playerBConBet = getBet(playerBCon);

  return (
    <div className="bg-table" style={{ marginTop: "5px" }}>
      <div className="com-casino-table-box ">
        {[
          { name: "Player A", player: playerA, con: playerACon },
          { name: "Player B", player: playerB, con: playerBCon },
        ]?.map(({ name, player, con }, idx) => {
          const mainSpot = getSpotAmount(
            player,
            `${name} Main`
          );

          const consecutiveSpot = getSpotAmount(
            con,
            `${name} Consecutive`
          );
          return (
            <div className="com-casino-table-child-box " key={idx}>
              <div className="casino-table-div common-table-padding w-100 ">

                {/* HEADER */}
                <div className="casino-table-div-header">

                  <div className="casino-table-div-title responsive-w-60">
                    {name}
                  </div>

                  <div className="casino-table-div-header-cell back-header responsive-w-20">
                    Back
                  </div>

                  <div className="casino-table-div-header-cell lay-header responsive-w-20">
                    Lay
                  </div>

                </div>


                {/* MAIN ROW */}
                <div className="casino-table-div-row">

                  {/* MAIN LABEL */}
                  <div className="casino-table-div-label responsive-w-60">

                    <div className="common-casino-nation-detail">

                      <span className="white-space-nowrap">
                        Main
                      </span>

                      {mainSpot && (
                        <span
                          className={`${Number(mainSpot.amount) >= 0
                            ? "text-success"
                            : "text-danger"
                            } market-book casino-nation-book`}
                        >
                          {mainSpot.amount}
                        </span>
                      )}

                    </div>

                  </div>


                  {/* BACK / LAY */}
                  {player?.gstatus === "SUSPENDED" ? (
                    <>
                      <div className="casino-div-cell back-cell position-relative wide-lock-cell">

                        <BetLock
                          content={<div className="lock-img" />}
                        />

                      </div>

                      <div className="casino-div-cell lay-cell position-relative wide-lock-cell">

                        <BetLock
                          content={<div className="lock-img" />}
                        />

                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        className="casino-div-cell back-cell responsive-w-20"
                        onClick={() =>
                          onSelect(
                            {
                              ...player,
                              otype: "back",
                              nat: `${player?.nat} Main`,
                            },
                            data
                          )
                        }
                      >
                        {player?.b || 0}
                      </div>

                      <div
                        className="casino-div-cell lay-cell responsive-w-20"
                        onClick={() =>
                          onSelect(
                            {
                              ...player,
                              otype: "lay",
                              nat: `${player?.nat} Main`,
                            },
                            data
                          )
                        }
                      >
                        {player?.l || 0}
                      </div>
                    </>
                  )}

                </div>


                {/* CONSECUTIVE ROW */}
                <div className="casino-table-div-row">

                  {/* CONSECUTIVE LABEL */}
                  <div className="casino-table-div-label">

                    <div className="common-casino-nation-detail">

                      <span className="white-space-nowrap">
                        Consecutive
                      </span>

                      {consecutiveSpot && (
                        <span
                          className={`${Number(consecutiveSpot.amount) >= 0
                            ? "text-success"
                            : "text-danger"
                            } market-book casino-nation-book`}
                        >
                          {consecutiveSpot.amount}
                        </span>
                      )}

                    </div>

                  </div>


                  {/* BACK / LAY */}
                  {con?.gstatus === "SUSPENDED" ? (
                    <>
                      <div className="casino-div-cell back-cell position-relative wide-lock-cell">

                        <BetLock
                          content={<div className="lock-img" />}
                        />

                      </div>

                      <div className="casino-div-cell lay-cell position-relative wide-lock-cell">

                        <BetLock
                          content={<div className="lock-img" />}
                        />

                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        className="casino-div-cell back-cell"
                        onClick={() =>
                          onSelect(
                            {
                              ...con,
                              otype: "back",
                              nat: `${con?.nat} Consecutive`,
                            },
                            data
                          )
                        }
                      >
                        {con?.b || 0}
                      </div>

                      <div
                        className="casino-div-cell lay-cell"
                        onClick={() =>
                          onSelect(
                            {
                              ...con,
                              otype: "lay",
                              nat: `${con?.nat} Consecutive`,
                            },
                            data
                          )
                        }
                      >
                        {con?.l || 0}
                      </div>
                    </>
                  )}

                </div>

              </div>
            </div>
          )

        })}

        <div className="w-100 mt-3 lock-top odd-even-div-table">

          {/* HEADER */}
          <div className="odd-even-header">

            <div className="odd-even-header-title"></div>

            {getCardOdds()?.map((c, i) => (
              <div
                key={i}
                className="odd-even-header-cell back-header"
              >
                {c.nat}
              </div>
            ))}

          </div>

          {renderCardRow("Odd")}
          {renderCardRow("Even")}

        </div>
      </div>



      <div className="teen-mobile-layout">



        <div className="mobile-section">

          <div className="mobile-section-header">
            <div>MAIN</div>
            <div>BACK</div>
            <div>LAY</div>
          </div>


          {/* PLAYER A */}
          <div className="mobile-betting-row">

            <div className="mobile-player-name">

              <span>
                PLAYER A
              </span>

              {(() => {
                const spot = getSpotAmount(
                  playerA,
                  "Player A Main"
                );

                return spot ? (
                  <span
                    className={`mobile-player-profit ${Number(spot.amount) >= 0
                      ? "text-success"
                      : "text-danger"
                      }`}
                  >
                    {spot.amount}
                  </span>
                ) : null;
              })()}

            </div>


            {renderMobileBetCell(
              playerA,
              "Main",
              "back",
              "Player A"
            )}

            {renderMobileBetCell(
              playerA,
              "Main",
              "lay",
              "Player A"
            )}

          </div>


          {/* PLAYER B */}
          <div className="mobile-betting-row">

            <div className="mobile-player-name">

              <span>
                PLAYER B
              </span>

              {(() => {
                const spot = getSpotAmount(
                  playerB,
                  "Player B Main"
                );

                return spot ? (
                  <span
                    className={`mobile-player-profit ${Number(spot.amount) >= 0
                      ? "text-success"
                      : "text-danger"
                      }`}
                  >
                    {spot.amount}
                  </span>
                ) : null;
              })()}

            </div>


            {renderMobileBetCell(
              playerB,
              "Main",
              "back",
              "Player B"
            )}

            {renderMobileBetCell(
              playerB,
              "Main",
              "lay",
              "Player B"
            )}

          </div>

        </div>


        {/* =====================================================
      CONSECUTIVE
  ===================================================== */}

        <div className="mobile-section">

          <div className="mobile-section-header">
            <div>CONSECUTIVE</div>
            <div>BACK</div>
            <div>LAY</div>
          </div>


          {/* PLAYER A */}
          <div className="mobile-betting-row">

            <div className="mobile-player-name">

              <span>
                PLAYER A
              </span>

              {(() => {
                const spot = getSpotAmount(
                  playerACon,
                  "Player A Consecutive"
                );

                return spot ? (
                  <span
                    className={`mobile-player-profit ${Number(spot.amount) >= 0
                      ? "text-success"
                      : "text-danger"
                      }`}
                  >
                    {spot.amount}
                  </span>
                ) : null;
              })()}

            </div>


            {renderMobileBetCell(
              playerACon,
              "Consecutive",
              "back",
              "Player A"
            )}

            {renderMobileBetCell(
              playerACon,
              "Consecutive",
              "lay",
              "Player A"
            )}

          </div>


          {/* PLAYER B */}
          <div className="mobile-betting-row">

            <div className="mobile-player-name">

              <span>
                PLAYER B
              </span>

              {(() => {
                const spot = getSpotAmount(
                  playerBCon,
                  "Player B Consecutive"
                );

                return spot ? (
                  <span
                    className={`mobile-player-profit ${Number(spot.amount) >= 0
                      ? "text-success"
                      : "text-danger"
                      }`}
                  >
                    {spot.amount}
                  </span>
                ) : null;
              })()}

            </div>


            {renderMobileBetCell(
              playerBCon,
              "Consecutive",
              "back",
              "Player B"
            )}

            {renderMobileBetCell(
              playerBCon,
              "Consecutive",
              "lay",
              "Player B"
            )}

          </div>

        </div>


        {/* =====================================================
      CARDS
  ===================================================== */}

        <div className="mobile-section mobile-cards-section">

          <div className="mobile-section-header">
            <div>CARDS</div>
            <div>ODD</div>
            <div>EVEN</div>
          </div>


          {getCardOdds()?.map((c, i) => {

            const oddData = c?.odds?.find(
              (item) =>
                item?.nat?.toLowerCase() === "odd"
            );

            const evenData = c?.odds?.find(
              (item) =>
                item?.nat?.toLowerCase() === "even"
            );


            const oddExposure = getCardExposure(c, oddData);
            const evenExposure = getCardExposure(c, evenData);

            const isSuspended =
              String(c?.gstatus || "").trim().toUpperCase() === "SUSPENDED";


            return (
              <div
                className="mobile-betting-row"
                key={i}
              >



                <div className="mobile-player-name">
                  CARD {i + 1}
                </div>



                <div
                  className="mobile-bet-cell mobile-back-cell position-relative"
                  onClick={() => {
                    if (isSuspended || !oddData) return;

                    onSelect(
                      {
                        ...c,
                        nat: `${c?.nat} - ${oddData?.nat}`,
                        subId: oddData?.sid,
                        b: oddData?.b,
                        otype: "back",
                      },
                      data
                    );
                  }}
                >
                  {isSuspended && (
                    <div className="teen-card-lock">
                      <BetLock content={<div className="lock-img" />} />
                    </div>
                  )}

                  <div className="mobile-card-bet-content">
                    {!isSuspended && (
                      <span className="mobile-card-odds">
                        {oddData?.b ?? 0}
                      </span>
                    )}

                    {oddExposure !== undefined && oddExposure !== null && (
                      <span
                        className={`mobile-card-profit-loss ${Number(oddExposure) >= 0
                          ? "text-success"
                          : "text-danger"
                          }`}
                      >
                        {formatProfitLoss(oddExposure)}
                      </span>
                    )}
                  </div>
                </div>


                <div
                  className="mobile-bet-cell mobile-back-cell position-relative"
                  onClick={() => {
                    if (isSuspended || !evenData) return;

                    onSelect(
                      {
                        ...c,
                        nat: `${c?.nat} - ${evenData?.nat}`,
                        subId: evenData?.sid,
                        b: evenData?.b,
                        otype: "back",
                      },
                      data
                    );
                  }}
                >
                  {isSuspended && (
                    <div className="teen-card-lock">
                      <BetLock content={<div className="lock-img" />} />
                    </div>
                  )}

                  <div className="mobile-card-bet-content">
                    {!isSuspended && (
                      <span className="mobile-card-odds">
                        {evenData?.b ?? 0}
                      </span>
                    )}

                    {evenExposure !== undefined && evenExposure !== null && (
                      <span
                        className={`mobile-card-profit-loss ${Number(evenExposure) >= 0
                          ? "text-success"
                          : "text-danger"
                          }`}
                      >
                        {formatProfitLoss(evenExposure)}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </div>
  );
};

export default Teen;
