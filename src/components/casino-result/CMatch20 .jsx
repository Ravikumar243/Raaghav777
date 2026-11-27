"use client";

import React from "react";
import "./cmatch20.css";

const CMatch20 = ({ resultScore, cmatch20Result }) => {
  const result = cmatch20Result || resultScore;

  if (!result) return null;

  const score = String(result?.score || "").split(",");

  const teamAName = "TEAM A";
  const teamBName = "TEAM B";

  // Ignore score[0]
  const teamAScore = `${score[1] || 0}/${score[2] || 0}`;
  const teamAOvers = `${score[3] || 0} OVERS`;

  const teamBScore = `${score[4] || 0}/${score[5] || 0}`;
  const teamBOvers = `${score[6] || 0} OVERS`;

  const message = result?.remark || result?.rdesc || "";

  return (
    <div className="cmatch20-result">

      <div className="cmatch20-title">
        CRICKET MATCH 20-20
      </div>

      <div className="cmatch20-scoreboard">

        <div className="cmatch20-teams">

          {/* TEAM A */}
          <div className="cmatch20-team">
            <div className="cmatch20-team-name">
              {teamAName}
            </div>

            <div className="cmatch20-team-score">
              {teamAScore}
            </div>

            <div className="cmatch20-team-overs">
              {teamAOvers}
            </div>
          </div>

          {/* TEAM B */}
          <div className="cmatch20-team">
            <div className="cmatch20-team-name">
              {teamBName}
            </div>

            <div className="cmatch20-team-score">
              {teamBScore}
            </div>

            <div className="cmatch20-team-overs">
              {teamBOvers}
            </div>
          </div>

        </div>

        <div className="cmatch20-message">
          {message}
        </div>

      </div>

    </div>
  );
};

export default CMatch20;