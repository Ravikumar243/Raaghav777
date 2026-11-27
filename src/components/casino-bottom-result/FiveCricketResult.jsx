
"use client";
import React from "react";
import "./casino-bottom-result.css";

const FiveCricketResult = ({ data }) => {
  if (!data) return null;

  const { rdesc, winnat, score = [] } = data;

  // Group scores by team
  const teamScores = score.reduce((acc, s) => {
    if (!acc[s.nat]) acc[s.nat] = [];
    acc[s.nat].push(s);
    return acc;
  }, {});

  const teams = Object.keys(teamScores);

  // Render innings table
  const renderInning = (team) => {
    const overs = teamScores[team] || [];

    // DESKTOP: Keep existing dynamic columns
    const renderDesktopTable = () => {
      let total = 0;
      let wktCount = 0;

      return (
        <table className="table five-cricket-desktop-table">
          <thead>
            <tr>
              <th className="team-column">{team}</th>

              {overs.map((_, index) => (
                <th key={index} className="over-column text-center">
                  {index + 1}
                </th>
              ))}

              <th className="run-over-column text-center">
                Run/Over
              </th>

              <th className="score-column text-center">
                Score
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="team-column">Over 1</td>

              {overs.map((over, index) => {
                const run = over?.run ?? "-";
                const wkt = over?.wkt;

                total += Number(over?.run || 0);
                if (wkt) wktCount++;

                return (
                  <td key={index} className="over-column text-center">
                    <span>{wkt ? "ww" : run}</span>
                  </td>
                );
              })}

              <td className="run-over-column text-center">
                {total}
              </td>

              <td className="score-column text-center">
                {total}/{wktCount}
              </td>
            </tr>
          </tbody>
        </table>
      );
    };

    // MOBILE: Always show 6 over columns
    const renderMobileTable = () => {
      let total = 0;
      let wktCount = 0;

      return (
        <table className="table five-cricket-mobile-table">
          <colgroup>
            <col style={{ width: "18%" }} />
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <col key={i} style={{ width: "7.5%" }} />
            ))}
            <col style={{ width: "18%" }} />
            <col style={{ width: "19%" }} />
          </colgroup>

          <thead>
            <tr>
              <th>{team}</th>

              {[1, 2, 3, 4, 5, 6].map((i) => (
                <th key={i} className="text-center">
                  {i}
                </th>
              ))}

              <th className="text-center">Run/Over</th>
              <th className="text-center">Score</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Over 1</td>

              {[0, 1, 2, 3, 4, 5].map((i) => {
                const over = overs[i];
                const run = over?.run ?? "-";
                const wkt = over?.wkt;

                if (over) {
                  total += Number(over?.run || 0);
                  if (wkt) wktCount++;
                }

                return (
                  <td key={i} className="text-center">
                    <span>{over ? (wkt ? "ww" : run) : "-"}</span>
                  </td>
                );
              })}

              <td className="text-center">{total}</td>
              <td className="text-center">
                {total}/{wktCount}
              </td>
            </tr>
          </tbody>
        </table>
      );
    };

    return (
      <div className="table-responsive">
        {renderDesktopTable()}
        {renderMobileTable()}
      </div>
    );
  };

  return (
    <div className="five-cricket-result">

      <div className="mt-2">
        <div className="text-end score-head">
          Winner:
          <span className="text-fancy"> {winnat}</span> | {rdesc}
        </div>
      </div>

      {teams[0] && (
        <div className="mt-2">
          <h4>First Inning</h4>
          {renderInning(teams[0])}
        </div>
      )}

      {teams[1] && (
        <div className="mt-2">
          <h4>Second Inning</h4>
          {renderInning(teams[1])}
        </div>
      )}

    </div>
  );
};

export default FiveCricketResult;
