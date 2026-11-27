import React, { useEffect, useState } from "react";
import { FaGavel, FaFutbol, FaTableTennis } from "react-icons/fa";
import "./GameTopStrip.css";
import { getLatestEventList } from "@/services/layout";

const eventIconMap = {
  1: FaFutbol,
  4: FaGavel,
};

const GameTopStrip = () => {
  const [games, setGames] = useState([]);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await getLatestEventList();

        const updatedGames = (response || []).map((item) => ({
          ...item,
          gameIcon:
            eventIconMap[item.etid] || FaTableTennis,
        }));

        setGames(updatedGames);
      } catch (error) {
        console.error("Failed to fetch latest games:", error);
      }
    };

    fetchGames();
  }, []);

  const handleGameClick = (game) => {
    if (!game?.sportId || !game?.id) {
      console.error("Sport ID or Game ID is missing", game);
      return;
    }

    const gameUrl = `/game-details/${game.sportId}/${game.id}`;

    window.location.href = gameUrl;
  };

  return (
    <div className="game-top-strip">
      <div className="game-top-scroll">

        {games.slice(0, 5).map((game) => {
          const Icon = game.gameIcon;

          return (
            <div
              key={game.id}
              className={`game-top-card ${
                game.sportId === 4
                  ? "cricket"
                  : game.sportId === 1
                  ? "football"
                  : "table"
              }`}
              onClick={() => handleGameClick(game)}
            >
              <div className="game-top-icon">
                <Icon />
              </div>

              <div className="game-top-name">
                {game.name}
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};

export default GameTopStrip;