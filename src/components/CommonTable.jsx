// components/CommonTable.js
import React from "react";
import { Table } from "react-bootstrap";
import "./CommonTable.css";
import BetLock from "./BetLock";

const CommonTable = ({
  columns = [],
  rows = [],
  className = "",
  title = "",
}) => {
  return (
    <div className={`common-table-wrapper ${className}`}>

      {/* Title outside table */}
      {title && (
        <div className="common-table-title">
          {title}
        </div>
      )}

      <Table
        bordered
        responsive
        className="common-table text-center p-0 m-0"
      >
        <thead>
          <tr>
            {columns.map((col, i) => {
              const thClass = `th-col-${i} th-${col
                .toLowerCase()
                .replace(/\s+/g, "-")}`;

              return (
                <th key={i} className={thClass}>
                  {col}
                </th>
              );
            })}
          </tr>
        </thead>


        <tbody>
          {rows.map((row, rowIdx) => {
            const isLocked = row?.isLock;

            const betType = String(
              row?.betType ?? row?.type ?? row?.side ?? ""
            ).toLowerCase();

            const betClass = betType.includes("lay")
              ? "casino-bet-lay"
              : betType.includes("back")
                ? "casino-bet-back"
                : "";

            const updateCol = isLocked
              ? columns.filter((_, index) => index === 0)
              : columns;

            return (
              <tr key={rowIdx} className={betClass}>
                {updateCol.map((col, colIdx) => {
                  const value = row[col] ?? "-";

                  const tdClass = `td-col-${colIdx} td-${col
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`;

                  return (
                    <React.Fragment key={colIdx}>
                      <td className={tdClass}>
                        {value}
                      </td>

                      {isLocked && colIdx === 0 && (
                        <td
                          colSpan={columns.length - 1}
                          className="position-relative td-locked"
                          style={{ height: "40px" }}
                        >
                          <BetLock content="SUSPENDED" />
                        </td>
                      )}
                    </React.Fragment>
                  );
                })}
              </tr>
            );
          })}
        </tbody>

      </Table>
    </div>
  );
};

export default CommonTable;