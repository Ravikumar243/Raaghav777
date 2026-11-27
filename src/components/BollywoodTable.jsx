import React from "react";
import "./BollywoodTable.css";
import BetLock from "./BetLock";

const symbolImages = {
  Black: [
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/spade.png",
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/club.png",
  ],
  Red: [
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/heart.png",
    "https://wver.sprintstaticdata.com/v238/static/front/img/cards/diamond.png",
  ],
};
const cardRanks = ["J", "Q", "K", "A"];

const BollywoodTable = ({ data, onSelect, bookBet }) => {
  const teams = data?.sub?.filter(
    (item) => item?.etype === "match" || item?.etype === "fancy1"
  ) || [];
  console.log(data, "teamsksjdlkf")
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getBet = (label) => {
    const item = data?.sub?.find(
      (item) => item?.nat?.toLowerCase() === label?.toLowerCase()
    );
    if (!item) return { profitLoss: undefined };

    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);

    if (label?.toLowerCase() === "odd") {
      const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
      return { ...item, profitLoss };
    } else {
      const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum - Number(bet.amount), 0) : undefined;
      return { ...item, profitLoss };
    }
  };

  const hasProfitLoss = (bet) =>
    bet?.profitLoss !== undefined &&
    bet?.profitLoss !== null &&
    Number.isFinite(Number(bet.profitLoss));

  const formatProfitLoss = (value) => {
    if (value === undefined || value === null) return "";

    return Number(value)
      .toFixed(3)
      .replace(/\.?0+$/, "");
  };
  const renderLock = (bet) =>
    bet?.gstatus === "SUSPENDED" && (
      <div className="bollywood-suspended-overlay">
        <BetLock content={<div className="lock-img" />} />
      </div>
    );


  const renderOddsRow = (row, i) => (
    <div key={i} className="d-md-flex btable-top-section">
      {row.map((team, idx) => {
        const spot = spotsData?.sdata?.find(
          (item) => String(item?.sid) === String(team?.sid)
        );

        const amount = spot?.amount;
        const hasAmount = amount !== undefined && amount !== null;

        return (
          <div
            key={idx}
            className="casino-odd-cell d-flex d-md-block w-100 align-items-center responsive-border-bottom py-0 mb-0 mb-md-1 p-0"
          >
            <div className="team-name">
              <div className="w-100 text-start text-md-center m-0">
                {team?.nat?.toLowerCase() === "odd"
                  ? "Odd"
                  : `${String.fromCharCode(65 + i * 3 + idx)}. ${team.nat}`}
              </div>


              <div className="casino-nation-book d-block d-md-none text-start">
                {hasAmount && (
                  <span
                    className={`${Number(amount) >= 0 ? "text-success" : "text-danger"
                      } market-book text-start`}
                  >
                    {amount}
                  </span>
                )}
              </div>
            </div>

            <div className="casino-odd-row-main">
              <div className="casino-odd-row gap-0 gap-md-1">
                <div
                  className="box blue position-relative text-black rounded-0"
                  onClick={() => onSelect({ ...team, otype: "back" }, data)}
                >
                  {renderLock(team)}
                  {team.b}
                </div>

                <div
                  className="box pink position-relative text-black rounded-0"
                  onClick={() => onSelect({ ...team, otype: "lay" }, data)}
                >
                  {renderLock(team)}
                  {team.l}
                </div>
              </div>

              {/* Desktop amount below odds boxes */}
              <div className="casino-nation-book text-center d-none d-md-block">
                {hasAmount && (
                  <span
                    className={`${Number(amount) >= 0 ? "text-success" : "text-danger"
                      } market-book`}
                  >
                    {amount}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderMiddleBox = (label, isOdds) => {
    const bet = getBet(label);
    return (
      <div className="w-100 text-center d-flex flex-column position-relative">
        <div className="team-name m-0">{isOdds ? label : bet?.b ?? 0}</div>
        <div
          className={`middle-cell cursor-pointer position-relative rounded-0 ${isOdds ? "flex-row" : "dark"
            }`}
        >
          {renderLock(bet)}
          {isOdds ? (
            <>
              <div
                className="box blue text-black rounded-0"
                onClick={() => onSelect({ ...bet, otype: "back" }, data)}
              >
                {bet?.b}
              </div>
              <div
                className="box pink text-black rounded-0"
                onClick={() => onSelect({ ...bet, otype: "lay" }, data)}
              >
                {bet?.l}
              </div>
            </>
          ) : (
            <div
              className="label"
              onClick={() => onSelect({ ...bet, otype: "back" }, data)}
            >
              <span className="card-icon bollywood-symbol-group">
                {symbolImages[label] ? (
                  symbolImages[label].map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`${label}-${index}`}
                      className="bollywood-symbol-img"
                    />
                  ))
                ) : (
                  label
                )}
              </span>
            </div>
          )}
        </div>
        {bet?.profitLoss !== undefined && (
          <div className="casino-nation-book casino-nation-book  text-center">
            <span
              className={`${bet?.profitLoss >= 0 ? "text-success" : "text-danger"
                } market-book mx-auto`}
            >
              {formatProfitLoss(bet?.profitLoss)}
            </span>
          </div>
        )}
      </div>
    );
  };
  const renderOddBox = (label, isOdds) => {
    const bet = getBet(label);

    return (
      <div className="casino-odd-cell d-flex d-md-block w-100 align-items-center responsive-border-bottom py-0 mb-0 mb-md-1 p-0">
        <div className="team-name">
          <div className="text-start text-md-center m-0">
            {isOdds ? label : bet?.b ?? 0}
          </div>

          {bet?.profitLoss !== undefined && (
            <div className="casino-nation-book d-block d-md-none text-start">
              <span
                className={`${bet?.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                  } market-book mx-auto`}
              >
                {formatProfitLoss(bet?.profitLoss)}
              </span>
            </div>
          )}
        </div>

        <div className="casino-odd-row-main">
          <div
            className={`middle-cell cursor-pointer position-relative rounded-0 ${isOdds ? "flex-row" : "dark"
              }`}
          >
            {isOdds ? (
              <>
                <div
                  className="box blue text-black rounded-0 position-relative"
                  onClick={() =>
                    onSelect(
                      { ...bet, otype: "back" },
                      data
                    )
                  }
                >
                  {renderLock(bet)}
                  {bet?.b}
                </div>

                <div
                  className="box pink text-black rounded-0 position-relative"
                  onClick={() =>
                    onSelect(
                      { ...bet, otype: "lay" },
                      data
                    )
                  }
                >
                  {renderLock(bet)}
                  {bet?.l}
                </div>
              </>
            ) : (
              <div
                className="label"
                onClick={() =>
                  onSelect(
                    { ...bet, otype: "back" },
                    data
                  )
                }
              >
                <span className="card-icon">
                  <span
                    className={
                      label === "Red"
                        ? "card-red"
                        : label === "Black"
                          ? "card-black"
                          : "card-white"
                    }
                  >
                    {blackAndRedSymbols[label] ?? label}
                  </span>
                </span>
              </div>
            )}
          </div>

          {bet?.profitLoss !== undefined && (
            <div className="casino-nation-book d-none d-md-block">
              <span
                className={`${bet?.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
                  } market-book mx-auto`}
              >
                {formatProfitLoss(bet?.profitLoss)}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };
  return (
    <div className="casino-container btable2-container-main bollywood">

      <div className="bollywood-match-odds">
        {teams
          .reduce((acc, curr, i) => {
            if (i % 3 === 0) acc.push([]);
            acc[acc.length - 1].push(curr);
            return acc;
          }, [])
          .map(renderOddsRow)}

      </div>

      <div className="casino-table-box mt-3">
        {/* <div className="casino-table-left-box left-odd-box btable-top-section p-1">
          {renderOddBox("Odd", true)}
        </div> */}

        <div className="casino-table-right-box right-odd-box">
          <div className="aaa-odd-box">
            {renderMiddleBox("Dulha Dulhan K-Q", false)}
          </div>

          <div className="aaa-odd-box">
            {renderMiddleBox("Barati J-A", false)}
          </div>
        </div>
      </div>

      <div className="casino-bottom-section flex-column flex-md-row mt-3">
        <div className="casino-table-left-box d-flex gap-3 p-1">
          <div className="aaa-odd-box">
            {renderMiddleBox("Red", false)}
          </div>

          <div className="aaa-odd-box">
            {renderMiddleBox("Black", false)}
          </div>
        </div>

        <div className="casino-table-right-box right-cards">
          <div className="casino-card-section text-center w-100">
            <div className="team-name mb-2">
              Cards {getBet("card J")?.b ?? 0}
            </div>

            <div className="card-list justify-content-center gap-0">
              {cardRanks.map((card, idx) => {
                const bet = getBet(`card ${card}`);

                return (
                  <div
                    key={idx}
                    className="position-relative card-odd-box-ab"
                  >
                    <div
                      className="card-box position-relative cursor-pointer"
                      onClick={() =>
                        onSelect(
                          { ...bet, otype: "back" },
                          data
                        )
                      }
                    >
                      {renderLock(bet)}

                      <img
                        src={`/v91/static/front/img/cards/${card}.png`}
                        alt={card}
                      />
                    </div>

                    {/* {bet?.profitLoss !== undefined && ( */}
                    <div className="casino-nation-book text-center">
                      <span
                        className={`${bet?.profitLoss >= 0
                          ? "text-success"
                          : "text-danger"
                          } market-book mx-auto`}
                      >
                        {formatProfitLoss(bet?.profitLoss)}
                      </span>
                    </div>
                    {/* )} */}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BollywoodTable;
