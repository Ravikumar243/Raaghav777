import React from "react";
import "./fantasy-sidebar.css";

const FantasySidebar = ({
  providers,
  selectedProvider,
  onProviderChange,
}) => {
  return (
    <div className="fantasy-provider-wrapper">

      {/* MOBILE PROVIDERS HEADING */}
      <div className="fantasy-mobile-providers-title">
        PROVIDERS
      </div>

      <div className="fantasy-sidebar">
        {providers.map((item) => (
          <div
            key={item.id}
            className={`fantasy-sidebar-card ${
              selectedProvider === item.id ? "active" : ""
            }`}
            onClick={() => onProviderChange(item.id)}
          >
            <img
              src={item.logo}
              alt={item.name}
            />

            <span>{item.name}</span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default FantasySidebar;