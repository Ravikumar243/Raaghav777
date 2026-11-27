import React from "react";
import './CasinoRules.css'

const CasinoRules = ({
  title = "RULES",
  heading,
  rules = [],
  className = "",
  showRulesHeading = true,
}) => {
  return (
    <div className={`patti2-rules-section ${className}`}>
      {/* Dynamic Title */}
      {showRulesHeading && (
        <div className="patti2-rules-title">
          {title}
        </div>
      )}

      {/* Dynamic Rule Heading */}
      <div className="patti2-rule-box">
        {heading && (
          <div className="patti2-rule-heading">
            {heading}
          </div>
        )}

        {/* Dynamic Rules */}
        <div className="patti2-rule-list">
          {rules.map((rule, index) => (
            <div className="patti2-rule-row" key={index}>
              <div className="patti2-rule-name">
                {rule.name}
              </div>

              <div className="patti2-rule-payout">
                {rule.payout}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CasinoRules;