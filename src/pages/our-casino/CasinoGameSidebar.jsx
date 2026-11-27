import React from "react";
import "./casino-game-sidebar.css";
import { useDomainConfig } from "@/Context/DomainProvider";

const casinoCategories = [
  "All Casino",
  "Roulette",
  "Teenpatti",
  "Poker",
  "Baccarat",
  "Dragon Tiger",
  "32 Cards",
  "Andar Bahar",
  "Lucky 7",
  "3 Card Judgement",
  "Casino War",
  "Worli",
  "Sports",
  "Bollywood",
  "Lottery",
  "Queen",
  "Race",
];

const CasinoGameSidebar = ({
  selectedCategory,
  onCategoryChange,
  logo,
}) => {

  const config = useDomainConfig();
  const IMG_URL = (import.meta.env.VITE_STORAGE_URL || "").replace(
    /\/+$/,
    ""
  );

  const logoUrl = config?.logo
    ? `${IMG_URL}/${String(config.logo).replace(/^\/+/, "")}`
    : "";

  return (
    <aside className="casino-game-sidebar-wrapper">

      <div className="casino-game-sidebar-logo">
        <img
          src={logoUrl || "/gameIcons/aj logo.png"}
          alt="Casino"
        />
      </div>

      <div className="casino-game-sidebar">
        {casinoCategories.map((category) => (
          <div
            key={category}
            className={`casino-game-sidebar-item ${selectedCategory === category ? "active" : ""
              }`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </div>
        ))}
      </div>

    </aside>
  );
};

export default CasinoGameSidebar;