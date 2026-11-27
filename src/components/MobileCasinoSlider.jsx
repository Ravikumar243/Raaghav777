import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCasinoDataList } from "@/services/dashboard";
import { getLocalStorage } from "@/libs/utils";
import { CASINO_GAME_IMAGES } from "@/pages/our-casino/casinoGames";
import { PROVIDER_GAMES } from "@/pages/our-casino/providerGames";
import "./MobileCasinoSlider.css";

const STORAGE_URL = "https://sportexchange.online/sport/";

const MobileCasinoSlider = () => {
  const navigate = useNavigate();

  const scrollRef = useRef(null);
  const touchStartX = useRef(null);

  const [games, setGames] = useState([]);

  /* =====================================================
     FETCH GAMES
  ===================================================== */

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const auth = getLocalStorage();

        const payload = {
          gmid: 35,
          ismob: 1,
        };

        if (auth?.user?.parent) {
          payload.parent = auth.user.parent;
        }

        const response = await getCasinoDataList(payload);

        const casinoGames = response?.t1 || [];

        const allowedGames = PROVIDER_GAMES["OUR CASINO"];

        const filteredGames = allowedGames
          ? casinoGames.filter((game) =>
              allowedGames.some(
                (name) =>
                  name.trim().toLowerCase() ===
                  game.gname?.trim().toLowerCase()
              )
            )
          : casinoGames;

        setGames(filteredGames);
      } catch (error) {
        console.error("Casino slider error:", error);
      }
    };

    fetchGames();
  }, []);

  /* =====================================================
     MOBILE AUTO SLIDER
     SAME LOGIC AS RIGHTSIDEBAR
  ===================================================== */

  useEffect(() => {
    const container = scrollRef.current;

    if (!container || !games?.length || games.length <= 3) {
      return;
    }

    const timer = setInterval(() => {
      const oneItemWidth =
        container.clientWidth / 3;

      const maxScroll =
        container.scrollWidth -
        container.clientWidth;

      const nextPosition =
        container.scrollLeft + oneItemWidth;

      if (nextPosition >= maxScroll - 10) {
        container.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        container.scrollTo({
          left: nextPosition,
          behavior: "smooth",
        });
      }
    }, 2500);

    return () => {
      clearInterval(timer);
    };
  }, [games]);


  /* =====================================================
     TOUCH START
  ===================================================== */

  const handleTouchStart = (e) => {
    touchStartX.current =
      e.touches[0].clientX;
  };


  /* =====================================================
     TOUCH END
  ===================================================== */

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) {
      return;
    }

    const container = scrollRef.current;

    if (!container) return;

    const difference =
      touchStartX.current -
      e.changedTouches[0].clientX;

    const oneItemWidth =
      container.clientWidth / 3;

    /* Swipe LEFT */
    if (difference > 40) {
      container.scrollBy({
        left: oneItemWidth,
        behavior: "smooth",
      });
    }

    /* Swipe RIGHT */
    if (difference < -40) {
      container.scrollBy({
        left: -oneItemWidth,
        behavior: "smooth",
      });
    }

    touchStartX.current = null;
  };


  /* =====================================================
     IMAGE
  ===================================================== */

  const getGameImage = (game) =>
    CASINO_GAME_IMAGES[game.gname] ||
    (game.imgUrl
      ? `${STORAGE_URL}${game.imgUrl}`
      : `/casino-icons/lc/${game.imgpath}`);


  if (!games.length) {
    return null;
  }


  /* =====================================================
     TRIPLE GAMES
     SAME AS RIGHTSIDEBAR
  ===================================================== */

  const sliderGames = [
    ...games,
    ...games,
    ...games,
  ];


  return (
    <div className="mobile-our-casino">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="mobile-our-casino-header">
        <span>OUR CASINO</span>
      </div>


      {/* ==========================================
          SLIDER
      ========================================== */}

      <div
        ref={scrollRef}
        className="mobile-our-casino-track"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >

        {sliderGames.map((game, index) => (
          <div
            className="mobile-our-casino-item"
            key={`${game.gmid}-${index}`}
            onClick={() =>
              navigate(`/casino/${game.gmid}`)
            }
          >
            <img
              src={getGameImage(game)}
              alt={game.gname}
              draggable={false}
            />
          </div>
        ))}

      </div>

    </div>
  );
};

export default MobileCasinoSlider;