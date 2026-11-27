import React from "react";
import "./BetTable.css";
import Spinner from "./spinner";
import { getGameColor } from "./gameColors";




const BetTable = ({ columns, rows, loading, activeTab }) => {


  const headerColor = getGameColor(activeTab);
 
  return (
    <div className="bet-table">
      <div
        className="bet-table-header"
        style={{
          backgroundColor: headerColor,
          color: "#fff",
        }}
      >
        {columns.map((col, idx) => (
          <div
            key={idx}
            className={
              idx === 0
                ? "bet-nation-name"
                : "bet-nation-odd"
            }
          >
            <b>{col === "Game" ? activeTab : col}</b>
          </div>
        ))}
      </div>

      <div className="bet-table-body">
        {loading ? (
          <div
            className="bet-table-row text-center"
            style={{
              width: "100%",
              height: "15rem",
            }}
          >
            <Spinner />
          </div>
        ) : rows && rows.length > 0 ? (
          rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="bet-table-row"
            >
              <div className="bet-nation-name">
                {row[columns[0]]}
              </div>

              {columns.slice(1).map((col, idx) => (
                <div
                  key={`value-${idx}`}
                  className="bet-nation-odd"
                >
                  {row[col]}
                </div>
              ))}
            </div>
          ))
        ) : (
          <div
            className="bet-table-row text-center"
            style={{ width: "100%" }}
          >
            No data available
          </div>
        )}
      </div>
    </div>
  );
};

export default BetTable;