import { useEffect, useRef } from "react";

function RightSidebarCasino({
  featuredGames,
  handleGameLaunch,
  mobile = false,
}) {
  const scrollRef = useRef(null);

  /* =====================================================
     DESKTOP AUTO SCROLL
     Keep existing desktop behavior exactly the same
  ===================================================== */

  useEffect(() => {
    if (mobile) return;

    const container = scrollRef.current;

    if (!container || !featuredGames?.length) return;

    const itemHeight = 200;
    const originalLength = featuredGames.length;

    // Start from middle copy
    container.scrollTop = originalLength * itemHeight;

    const autoScroll = () => {
      container.scrollTo({
        top: container.scrollTop + itemHeight,
        behavior: "smooth",
      });
    };

    let timer = setInterval(autoScroll, 2500);

    const handleScroll = () => {
      const totalHeight = originalLength * itemHeight;

      if (container.scrollTop >= totalHeight * 2) {
        container.scrollTop -= totalHeight;
      }

      if (container.scrollTop <= 0) {
        container.scrollTop += totalHeight;
      }
    };

    const stop = () => {
      clearInterval(timer);
    };

    const start = () => {
      clearInterval(timer);

      timer = setInterval(autoScroll, 2500);
    };

    container.addEventListener("scroll", handleScroll);
    container.addEventListener("mouseenter", stop);
    container.addEventListener("mouseleave", start);

    return () => {
      clearInterval(timer);

      container.removeEventListener(
        "scroll",
        handleScroll
      );

      container.removeEventListener("mouseenter", stop);
      container.removeEventListener("mouseleave", start);
    };
  }, [featuredGames, mobile]);




  useEffect(() => {
    if (!mobile) return;

    const container = scrollRef.current;

    if (!container || !featuredGames?.length) return;

    const timer = setInterval(() => {
      const onePageWidth =
        container.clientWidth / 3;

      const maxScroll =
        container.scrollWidth - container.clientWidth;

      const nextPosition =
        container.scrollLeft + onePageWidth;

      if (nextPosition >= maxScroll - 5) {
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
  }, [featuredGames, mobile]);


  /* =====================================================
     GAMES
  ===================================================== */

  const games = [
    ...featuredGames,
    ...featuredGames,
    ...featuredGames,
  ];


 return (
  <>
    {mobile && (
      <div className="mobile-casino-section-title">
         <span>NEW GAMES</span>
      </div>
    )}

    <div
      className={
        mobile
          ? "casino-mobile-slider"
          : "casino-right-sidebar"
      }
      ref={scrollRef}
    >
      {games?.map((game, index) => (
        <div
          key={`${game.gameId}-${index}`}
          className="casino-banner"
          onClick={() =>
            handleGameLaunch(
              game.gameId,
              game.gameName
            )
          }
        >
          <img
            src={
              game.image ||
              "/casino-icons/default.jpg"
            }
            alt={game.gameName}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "/casino-icons/default.jpg";
            }}
          />
        </div>
      ))}
    </div>
  </>
);
}

export default RightSidebarCasino;