import React from "react";
import "./Title.css";
import { formatAmount } from "@/libs/utils";

const Title = ({
  label = "Title",
  isSuspended = false,
  linkText = "",
  linkHref = "",
  className = "",
  cashout = false,
  cashoutDisabled = false,
  onClick = null,
  leftText = false,
  onCashOut,

  // Collapse
  collapsible = false,
  isCollapsed = false,
  onToggleCollapse,
  min = 0,
  max = 0,
}) => {
  console.log("min, max", min, max);
  const handleCollapseClick = (e) => {
    e.stopPropagation();

    if (onToggleCollapse) {
      onToggleCollapse();
    }
  };

  const handleCashoutClick = (e) => {
    e.stopPropagation();

    if (!cashoutDisabled && onCashOut) {
      onCashOut();
    }
  };

  return (
    <div
      className={`market-title casino-market-title title-${label
        .toLowerCase()
        .replace(/\s+/g, "-")} ${className}`}
      onClick={onClick}
    >
      <div className="title-left-section">
        {collapsible && (
          <button
            type="button"
            className="title-collapse-btn"
            onClick={handleCollapseClick}
            aria-label={isCollapsed ? "Expand" : "Collapse"}
          >
            <i
              className={`fas ${isCollapsed ? "fa-chevron-down" : "fa-chevron-up"
                }`}
            />
          </button>
        )}

        <span>{label}</span>
      </div>
      <div className="title-right-section">
        {linkHref ? (
          <a
            href={linkHref}
            onClick={(e) => e.stopPropagation()}
          >
            {linkText}
          </a>
        ) : (
          linkText && <span>{linkText}</span>
        )}

        {leftText && <span>{leftText}</span>}

        {/* CASHOUT */}
        {cashout && (
          <div
            className={`btn btn-sm border-0 ${cashoutDisabled
              ? "cashout-bg text-white disabled"
              : "cashout-bg text-white cashout-bg"
              }`}
            style={
              cashoutDisabled
                ? {
                  pointerEvents: "none",
                  // opacity: 0.5,
                  cursor: "not-allowed",
                  borderRadius: "0",
                }
                : {
                  cursor: "pointer",
                }
            }
            onClick={handleCashoutClick}
          >
            Cashout
          </div>
        )}

        {/* ONLY FOR LIVE MATCH */}
        {/* {collapsible && !className.includes("casino-games") && (
          <button
            type="button"
            className="title-collapse-btn"
            onClick={handleCollapseClick}
            aria-label={isCollapsed ? "Expand" : "Collapse"}
          >
            <i
              className={`fas ${
                isCollapsed ? "fa-chevron-down" : "fa-chevron-up"
              }`}
            />
          </button>
        )} */}
      </div>
      {(Number(min) > 0 || Number(max) > 0) && (
        <div className="max-value">
          {Number(min) > 0 && (
            <span>Min: {formatAmount(min)} </span>
          )}
          {Number(max) > 0 && (
            <span>Max: {formatAmount(max)}</span>
          )}
        </div>
      )}

    </div>
  );
};

export default Title;