import React from "react";
import "./CasinoHeader.css";
import { getGameColor } from "./gameColors";
import { useSportSelection } from "@/Context/SportSelectionContext";

const CasinoHeader = ({
  title = "Casino",
  showRoundId = true,
  roundId = "",
  onClick,
  className = "",
  terms = false,
  showTerms,
  rightContent,
  subTitle,

  // TV
  showTv = false,
  onTvClick,
}) => {
  const {
    activeTab,
    setActiveTab,
    activeEtid,
    setActiveEtid,
  } = useSportSelection();

  const headerColor = activeTab
    ? getGameColor(activeTab)
    : undefined;

  return (
    <div
      className={`casino-header ${className}`}
      style={
        !className
          ? {
            backgroundColor: headerColor,
            color: "#fff",
          }
          : undefined
      }
    >
      {/* LEFT */}
      <div className="d-flex align-items-center gap-1">
        <span className="casino-name game-name-font">
          {subTitle} &gt; {title}

          {onClick && (
            <span
              onClick={onClick}
              className="cursor-pointer"
            >
              <small style={{ fontSize: "12px" }}>
                Rules
              </small>
            </span>
          )}
        </span>

        {terms && (
          <div
            className="cursor-pointer"
            onClick={showTerms}
          >
            <small style={{ fontSize: "12px" }}>
              Terms and Conditions
            </small>

            <i
              className="fas fa-info-circle ms-2"
              style={{ fontSize: "12px" }}
            />
          </div>
        )}
      </div>

      {/* RIGHT */}
      <div className="d-flex align-items-center ms-auto">

        {rightContent}

        {/* TV ICON */}


        {roundId && (
          <span className="casino-rid ms-3">
            <small>
              {showRoundId ? "Round ID:" : ""}{" "}
              <span className="game-name-font">
                {roundId} (UTC+5:30)
              </span>
            </small>
          </span>
        )}

        {showTv && (
          <span
            className="casino-tv-icon"
            onClick={onTvClick}
            title="Live TV"
          >
            <i className="fas fa-tv" />
          </span>
        )}

      </div>
    </div>
  );
};

export default CasinoHeader;