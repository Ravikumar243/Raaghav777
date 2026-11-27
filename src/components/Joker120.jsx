import React, { useEffect, useState } from "react";
import "./Joker120.css";
import BetLock from "./BetLock";

const Joker120 = ({ data, onSelect, bookBet, gameEtId }) => {
  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const cardImages = Array.from({ length: 13 }, (_, i) => {
    return `https://wver.sprintstaticdata.com/v238/static/front/img/joker1/${i + 1}.png`;
  });

  const selectedCards = data?.card
    ?.split(",")
    ?.every((item) => item === "1");

  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selectedCards) {
      setSelected(null);
    }
  }, [data?.card]);

  const selectedJoker = bookBet?.bets?.find(
    (item) => item?.selected?.length > 0
  );

  const getProfitAndLoss = (targetPlayer) => {
    if (!targetPlayer) return undefined;

    // Get all bets belonging to this Joker market
    const allBets = (bookBet?.bets || []).filter((bet) =>
      (data?.sub || []).some(
        (player) =>
          String(player.sid) === String(bet.sectionId)
      )
    );

    if (allBets.length === 0) {
      return undefined;
    }

    const exposure = allBets.reduce((sum, bet) => {
      const amount = Number(bet.amount) || 0;

      const odds = parseFloat(
        bet.odds ||
        bet.uRate ||
        0
      );

      const isTarget =
        String(bet.sectionId) ===
        String(targetPlayer.sid);

      const multiplier =
        odds > 10
          ? odds / 100
          : odds - 1;

      if (bet.betType === "back") {
        return (
          sum +
          (isTarget
            ? amount * multiplier
            : -amount)
        );
      } else {
        return (
          sum +
          (isTarget
            ? -amount * multiplier
            : amount)
        );
      }
    }, 0);

    return Math.round(exposure);
  };

  const handleSelect = async (player, isLay = false) => {
    let select = selected;

    if (selectedJoker?.selected) {
      select = {
        value: Number(selectedJoker?.selected),
        image: `/v91/static/front/img/joker1/${selectedJoker?.selected}.png`,
        clear: () => setSelected(null),
      };

      setSelected(select);
    }

    await onSelect(
      isLay ? { ...player, otype: "lay" } : player,
      data,
      null,
      select
    );
  };

  return (
    <div className="casino-table" style={{ marginTop: "5px" }}>
      <div className="casino-table-box">

        {/* Joker selection box */}
        {!selectedJoker?.selected &&
          selectedCards && (
            <div className="joker1-box w-100 mb-2">
              <div className="joker1-other-cards">
                <h4>Select your Joker</h4>

                <div>
                  {cardImages.map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      className={
                        selected?.value === index + 1 ? "select" : ""
                      }
                      alt={`card-${index + 1}`}
                      onClick={() =>
                        setSelected({
                          value: index + 1,
                          image: src,
                          clear: () => setSelected(null),
                        })
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

        <div className="d-md-flex gap-2">

          {data?.sub?.map((player, index) => {
            const profitLoss = getProfitAndLoss(player);

            return (
              <div
                className="casino-table-poison w-100 common-table-padding"
                key={index}
              >
                <div className="joker-row">

                  {/* Nation */}
                  <div className="responsive-w-60">
                    <div className="common-casino-nation-detail">

                      <div className="white-space-nowrap-joker">
                        <span className="joker-player-name">
                          {player.nat}
                        </span>

                        {profitLoss !== undefined && (
                          <span
                            className={`joker-profit-loss ${profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                              }`}
                          >
                            {profitLoss}
                          </span>
                        )}
                      </div>

                    </div>
                  </div>

                  {/* Back */}
                  <div
                    className="back-cell position-relative responsive-w-20"
                    onClick={() => handleSelect(player)}
                  >
                    {player.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}

                    {player.b || "0"}
                  </div>

                  {/* Lay */}
                  <div
                    className="lay-cell position-relative responsive-w-20"
                    onClick={() => handleSelect(player, true)}
                  >
                    {player.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}

                    {player.l || "0"}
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

export default Joker120;