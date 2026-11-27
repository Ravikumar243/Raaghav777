"use client";

import React from "react";
import "./casino-bottom-result.css";

const Mogambo = ({ data }) => {
  if (!data) return null;

  const { card = "", rdesc = "", winnat = "" } = data;

  const cards = card
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1");

  const [dagaCard, tejaCard, mogamboCard] = cards.map((c) =>
    typeof c === "number" ? String(c) : (c ?? "1").toString()
  );

  const [winnerName = "", total = ""] = (rdesc || "")
    .split("#")
    .map((s) => s?.trim() || "");

  const getCardImage = (code) =>
    `/v91/static/front/img/cards/${code}.jpg`;

  const handleImgError = (e) => {
    e.currentTarget.style.visibility = "hidden";
    e.currentTarget.style.width = "0";
    e.currentTarget.style.margin = "0";
  };

  const winnerImage =
    "https://wver.sprintstaticdata.com/v239/static/front/img/winner.png";

  return (
    <div className="mogambo-result">
      <div className="mogambo-result-main">


        <div className="mogambo-result-player">

          <div className="mogambo-result-horizontal">

            {/* WINNER - LEFT */}
            {winnat === "Daga/Teja" && (
              <div className="mogambo-result-winner">
                <img
                  src={winnerImage}
                  alt="Winner"
                />
              </div>
            )}

            {/* TITLE + CARDS - ONE COLUMN */}
            <div className="mogambo-result-content">

              <h4 className="mogambo-result-title">
                Daga / Teja
              </h4>

              <div className="mogambo-result-cards">

                <img
                  src={getCardImage(dagaCard)}
                  onError={handleImgError}
                  alt=""
                />

                <img
                  src={getCardImage(tejaCard)}
                  onError={handleImgError}
                  alt=""
                />

              </div>

            </div>

          </div>

        </div>

        <div className="mogambo-result-player">

          <div className="mogambo-result-horizontal">

            {winnat === "Mogambo" && (
              <div className="mogambo-result-winner">
                <img
                  src={winnerImage}
                  alt="Winner"
                />
              </div>
            )}

            <div className="mogambo-result-content">

              <h4 className="mogambo-result-title">
                Mogambo
              </h4>

              <div className="mogambo-result-cards">

                <img
                  src={getCardImage(mogamboCard)}
                  onError={handleImgError}
                  alt=""
                />

              </div>

            </div>

          </div>

        </div>


        {/* ===================================================
            WINNER INFO
        =================================================== */}
        <div className="mogambo-result-info">

          <div className="mogambo-result-info-row">
            <span>Winner:</span>
            <strong>
              {winnerName?.replace("~", "\u00A0")}
            </strong>
          </div>

          <div className="mogambo-result-info-row">
            <span>Total:</span>
            <strong>
              {total?.replace("~", "\u00A0")}
            </strong>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Mogambo;