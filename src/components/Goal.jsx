import React, { useState } from "react";
import Title from "./Title";
import CommonTable from "./CommonTable";
import BetLock from "./BetLock";
import "./Goal.css";

const formatBack = (entry, isSuspended, onSelect) => {
  const hasOdds = Number(entry?.b) > 0;

  return (
    <div
      className={`
        back
        position-relative
        cursor-pointer
        common-casino-nation-detail
        ${isSuspended ? "goal-back-suspended" : ""}
      `}
      style={{ minWidth: "80px" }}
      onClick={isSuspended || !hasOdds ? undefined : onSelect}
    >
      {isSuspended && (
        <BetLock content={<div className="lock-img" />} />
      )}

      <p className="p-0 m-0 text-center mx-auto">
        {hasOdds ? entry?.b : "-"}
      </p>

      <span className="text-center mx-auto">
        {hasOdds ? formatAmount(entry?.bs) : "-"}
      </span>
    </div>
  );
};

const formatLay = (entry, isSuspended, onSelect) => {
  const hasOdds = Number(entry?.l) > 0;

  return (
    <div
      className={`
        lay
        position-relative
        cursor-pointer
        common-casino-nation-detail
        ${isSuspended ? "goal-lay-suspended" : ""}
      `}
      style={{ minWidth: "80px" }}
      onClick={isSuspended || !hasOdds ? undefined : onSelect}
    >
      {isSuspended && (
        <BetLock content={<div className="lock-img" />} />
      )}

      <p className="p-0 m-0 text-center mx-auto">
        {hasOdds ? entry?.l : "-"}
      </p>

      <span className="text-center mx-auto">
        {hasOdds ? formatAmount(entry?.ls) : "-"}
      </span>
    </div>
  );
};

const formatAmount = (value) => {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  const num = Number(value);

  if (Number.isNaN(num)) {
    return value;
  }

  if (num >= 100000) {
    return `${num / 100000}L`;
  }

  if (num >= 1000) {
    return `${num / 1000}K`;
  }

  return num;
};

const formatMinMax = (entry) => (
  <div
    className="fancy-min-max text-end ps-1"
    style={{ maxWidth: "100px" }}
  >
    <span>
      Min: {entry?.min?.toFixed(0) ?? "-"}
    </span>

    <br />

    <span>
      Max: {formatAmount(entry?.max)}
    </span>
  </div>
);

const Goal = ({ data = {}, onSelect, bookBet }) => {
  const [isPlayerCollapsed, setIsPlayerCollapsed] = useState(false);
  const [isGoalTypeCollapsed, setIsGoalTypeCollapsed] = useState(false);

  const [activeComboInfo, setActiveComboInfo] = useState(null);

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  const renderRow = (entry, hasLay = false, isComboRow = false) => {
    const isSuspended =
      entry?.gstatus === "SUSPENDED" ||
      data?.gstatus === "SUSPENDED";

   const bookAmount = spotsData?.sdata?.find(
  (d) => d?.sid == entry?.sid
)?.amount;

    const row = {
      "": (
        <div
          className={`common-casino-nation-detail ${isComboRow ? "combo-row-detail" : ""
            }`}
        >
          <span>{entry?.nat}</span>

          <div className="casino-nation-book market-nation-book text-center w-auto">
            <span
              className={`${bookAmount >= 0
                ? "text-success"
                : "text-danger"
                } market-book w-auto`}
            >
              {bookAmount}
            </span>
          </div>

          {isComboRow && (
            <>
              <button
                type="button"
                className="combo-mobile-info-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  setActiveComboInfo((prev) =>
                    prev === entry?.sid ? null : entry?.sid
                  );
                }}
              >
                i
              </button>

              {activeComboInfo === entry?.sid && (
                <div
                  className="combo-mobile-minmax-popup"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div>
                    <strong>Min:</strong>{" "}
                    {entry?.min != null
                      ? entry.min.toFixed(0)
                      : "-"}
                  </div>

                  <div>
                    <strong>Max:</strong>{" "}
                    {formatAmount(entry?.max)}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      ),

      Back: formatBack(
        entry,
        isSuspended,
        () => onSelect({ ...entry, otype: "back" }, data)
      ),
    };

    if (hasLay) {
      row.Lay = formatLay(
        entry,
        isSuspended,
        () => onSelect({ ...entry, otype: "lay" }, data)
      );
    }

    row[" "] = formatMinMax(entry);

    return row;
  };

  /*
   * ---------------------------------------------------------
   * ALL SUB DATA
   * ---------------------------------------------------------
   */
  const subList = Array.isArray(data?.sub)
    ? data.sub
    : [];

  /*
   * ---------------------------------------------------------
   * PLAYER
   * ---------------------------------------------------------
   */
  const playerList = subList.filter(
    (d) =>
      d?.visible !== 0 &&
      d?.subtype === "player"
  );

  // const playerHasLay =
  //   playerList.some((d) => Number(d?.l) > 0) ||
  //   data?.gstatus === "SUSPENDED";

  const playerIsSuspended =
  data?.gstatus === "SUSPENDED" ||
  playerList.some((d) => d?.gstatus === "SUSPENDED");

const playerHasLay =
  playerList.some((d) => Number(d?.l) > 0) || playerIsSuspended;

  const playerColumns = playerHasLay
    ? ["", "Back", "Lay", " "]
    : ["", "Back", " "];

  const playerRows = playerList.map((entry) =>
    renderRow(entry, playerHasLay)
  );

  /*
   * ---------------------------------------------------------
   * GOAL TYPE + METHOD
   * ---------------------------------------------------------
   */
  const goalTypeList = subList.filter(
    (d) =>
      d?.visible !== 0 &&
      (
        d?.subtype === "goal" ||
        d?.subtype === "method"
      )
  );

  // const goalTypeHasLay =
  //   goalTypeList.some((d) => Number(d?.l) > 0) ||
  //   data?.gstatus === "SUSPENDED";


  const goalTypeIsSuspended =
  data?.gstatus === "SUSPENDED" ||
  goalTypeList.some((d) => d?.gstatus === "SUSPENDED");

const goalTypeHasLay =
  goalTypeList.some((d) => Number(d?.l) > 0) || goalTypeIsSuspended;
  
  const goalTypeColumns = goalTypeHasLay
    ? ["", "Back", "Lay", " "]
    : ["", "Back", " "];

  const goalTypeRows = goalTypeList.map((entry) =>
    renderRow(entry, goalTypeHasLay)
  );

  /*
   * ---------------------------------------------------------
   * COMBO
   * ---------------------------------------------------------
   */
  const comboList = subList.filter(
    (d) =>
      d?.visible !== 0 &&
      d?.subtype === "combo"
  );

  const comboHasLay =
    comboList.some((d) => Number(d?.l) > 0) ||
    data?.gstatus === "SUSPENDED";

  const comboColumns = comboHasLay
    ? ["", "Back", "Lay", " "]
    : ["", "Back", " "];

  const mobileComboColumns = comboHasLay
    ? ["", "Back", "Lay"]
    : ["", "Back"];

  const comboRows = comboList.map((entry) =>
    renderRow(entry, comboHasLay, true)
  );

  const halfCombo = Math.ceil(
    comboRows.length / 2
  );

  const comboCol1 = comboRows.slice(
    0,
    halfCombo
  );

  const comboCol2 = comboRows.slice(
    halfCombo
  );

  return (
    <div className="Tie-table goal-main">

      {/* =====================================================
          PLAYER + GOAL TYPE
      ===================================================== */}
      <div className="d-flex flex-wrap justify-content-between">

        {playerRows.length > 0 && (
          <div className="goal-table">

            <Title
              label="Who Will Goal Next?"
              className="mt-1 casino-games Goal-Next"
              collapsible={true}
              isCollapsed={isPlayerCollapsed}
              onToggleCollapse={() =>
                setIsPlayerCollapsed(
                  (prev) => !prev
                )
              }
            />

            {!isPlayerCollapsed && (
              <CommonTable
                columns={playerColumns}
                rows={playerRows}
              />
            )}
          </div>
        )}

        {goalTypeRows.length > 0 && (
          <div className="goal-table">

            <Title
              label="Method Of Next Goal"
              className="mt-1 casino-games Goal-Next"
              collapsible={true}
              isCollapsed={isGoalTypeCollapsed}
              onToggleCollapse={() =>
                setIsGoalTypeCollapsed(
                  (prev) => !prev
                )
              }
            />

            {!isGoalTypeCollapsed && (
              <CommonTable
                columns={goalTypeColumns}
                rows={goalTypeRows}
              />
            )}
          </div>
        )}
      </div>

      {/* =====================================================
          COMBO
      ===================================================== */}
      {/* {comboRows.length > 0 && (
        <div className="mt-2">

          <Title
            label="Combo"
            className="mt-1"
          />

          <div className="d-flex flex-wrap justify-content-between">

            <div className="goal-table">
              <CommonTable
                columns={comboColumns}
                rows={comboCol1}
              />
            </div>

            <div className="goal-table">
              <CommonTable
                columns={comboColumns}
                rows={comboCol2}
              />
            </div>

          </div>
        </div>
      )} */}

      {comboRows.length > 0 && (
        <div className="mt-2 combo-section">

          <Title
            label="Combo"
            className="mt-1"
          />

          <div className="d-flex flex-wrap justify-content-between combo-tables">

            <div className="goal-table combo-table">
              <div className="desktop-combo-table">
                <CommonTable
                  columns={comboColumns}
                  rows={comboCol1}
                />
              </div>

              <div className="mobile-combo-table">
                <CommonTable
                  columns={mobileComboColumns}
                  rows={comboCol1}
                />
              </div>
            </div>

            <div className="goal-table combo-table">
              <div className="desktop-combo-table">
                <CommonTable
                  columns={comboColumns}
                  rows={comboCol2}
                />
              </div>

              <div className="mobile-combo-table">
                <CommonTable
                  columns={mobileComboColumns}
                  rows={comboCol2}
                />
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Goal;