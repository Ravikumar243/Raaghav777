"use client";

import React, { useEffect, useMemo, useState } from "react";
import FantasySidebar from "./FantasySidebar";
import { FANTASY_PROVIDERS } from "./fantasyProviders";
import "./fantasy.css";
import { getSettingsGameList } from "@/services/dashboard";

const OurFantasy = () => {
  const [gameList, setGameList] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState("our");
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(false);

  // FETCH FANTASY GAMES
  const fetchFantasyGames = async () => {
    try {
      setLoading(true);

      const res = await getSettingsGameList();


      const games =
        Array.isArray(res?.data) ? res.data :
          Array.isArray(res?.data?.data) ? res.data.data :
            Array.isArray(res?.data?.t1) ? res.data.t1 :
              Array.isArray(res?.data?.games) ? res.data.games :
                [];

      setGameList(games);
    } catch (error) {
      console.error("Fantasy game API error:", error);
      setGameList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFantasyGames();
  }, []);

  // NORMALIZE PROVIDER NAME
  const normalizeProvider = (value = "") => {
    return String(value)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  };

  // SELECTED PROVIDER
  const selectedProviderData = FANTASY_PROVIDERS.find(
    (provider) => provider.id === selectedProvider
  );

  // FILTER GAMES USING game_provider
  const filteredGames = useMemo(() => {
    if (!selectedProviderData) return [];

    return gameList.filter((game) => {
      const gameProvider = normalizeProvider(game?.game_provider);

      const selectedProviderName = normalizeProvider(
        selectedProviderData.name
      );

      const providerMatches =
        gameProvider === selectedProviderName;

      const searchMatches = String(game?.game_name || "")
        .toLowerCase()
        .includes(searchValue.trim().toLowerCase());

      return (
        providerMatches &&
        searchMatches &&
        game?.game_status?.toLowerCase() === "active"
      );
    });
  }, [gameList, selectedProviderData, searchValue]);

  return (
    <div className="fantasy-page">

      {/* PROVIDER SIDEBAR */}
      <FantasySidebar
        providers={FANTASY_PROVIDERS}
        selectedProvider={selectedProvider}
        onProviderChange={(id) => {
          setSelectedProvider(id);
          setSearchValue("");
        }}
      />

      <div className="fantasy-mobile-selected-provider">
        {selectedProviderData?.name}
      </div>

      <div className="fantasy-main-content">

        {/* SEARCH */}
        {/* 
        <div className="fantasy-header">
          <input
            type="text"
            placeholder="Search games..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
        */}

        {/* GAME GRID */}
        <div className="fantasy-game-grid">

          {loading ? (
            <div className="fantasy-message">
              Loading games...
            </div>
          ) : filteredGames.length > 0 ? (

            filteredGames.map((game) => (
              <div
                key={game._id || game.game_identifier}
                className="fantasy-game-card"
              >
                <img
                  src={game.game_image}
                  alt={game.game_name}
                  loading="lazy"
                />

                <div className="fantasy-game-overlay">
                  <span>{game.game_name}</span>
                </div>
              </div>
            ))

          ) : (
            <div className="fantasy-message">
              No games available for this provider.
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default OurFantasy;