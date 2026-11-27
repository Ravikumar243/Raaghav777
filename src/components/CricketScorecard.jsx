import React from "react";
import "./CricketScorecard.css";

const CricketScorecard = ({
    scorecard = {
        team1: {
            name: "AUS",
            score: "60-6",
            overs: "5.0",
            runRate: "CRR 17.71",
        },
        team2: {
            name: "IND",
            score: "62-2",
            overs: "3.3",
        },
        result: "IND won the match",
        runs: ["2", "3", "4", "3"],
    },
}) => {
    return (
        <div className="cricket-scorecard">
            <div className="criket-scorecard-box">

                {/* AUS */}
                <div className="cricket-score-row">
                    <div className="cricket-score-icon">
                        <span className="cricket-ball-icon">◉</span>
                    </div>

                    <div className="cricket-score-info">
                        <div className="cricket-score">
                            <span>{scorecard.team1.score}</span>
                            <span className="cricket-overs">
                                ({scorecard.team1.overs})
                            </span>
                        </div>

                        <div className="cricket-team-name">
                            {scorecard.team1.name}
                        </div>
                    </div>
                </div>

                {/* CRR */}
                <div className="cricket-crr">
                    {scorecard.team1.runRate}
                </div>

                {/* IND */}
                <div className="cricket-score-row">
                    <div className="cricket-score-icon">
                        <span className="cricket-bat-icon">╱</span>
                    </div>

                    <div className="cricket-score-info">
                        <div className="cricket-score">
                            <span>{scorecard.team2.score}</span>
                            <span className="cricket-overs">
                                ({scorecard.team2.overs})
                            </span>
                        </div>

                        <div className="cricket-team-name">
                            {scorecard.team2.name}
                        </div>
                    </div>
                </div>

                {/* RESULT */}
                {scorecard.result && (
                    <div className="cricket-match-result">
                        {scorecard.result}
                    </div>
                )}

                {/* RUN BOXES */}
                {scorecard.runs?.length > 0 && (
                    <div className="cricket-run-list">
                        {scorecard.runs.map((run, index) => (
                            <div
                                className="cricket-run-box"
                                key={index}
                            >
                                {run}
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
};

export default CricketScorecard;