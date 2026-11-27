import React from "react";
import "./Remark.css";

const Remark = ({ text, noIcon = false }) => {
  return (
    <div className={`casino-remark ${noIcon ? "casino-remark--simple" : ""}`}>
      {!noIcon && (
        <div className="remark-icon">
          <span className="remark-bubble"></span>
        </div>
      )}

      <marquee scrollamount="3">
        {text}
      </marquee>
    </div>
  );
};

export default Remark;