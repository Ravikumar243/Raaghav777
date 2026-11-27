import React, { useEffect, useState } from "react";
import Title from "./Title";
import "./SuperOver3.css";
import FancyBetsOneTable from "./FancyBetsOneTable";
import FancyBetsTable from "./FancyBetsTable";
import BookmakerTable from "./BookmakerTable";

// Helpers
const formatOdds = (odds, type, onSelect) => {
  const value = odds?.find((o) => o.otype === type);

  return (
    <div
      className={`${type} ${type === "lay" ? "border-radius-0" : ""}`}
      style={{ minWidth: "80px" }}
      onClick={() => {
        onSelect?.(value);
      }}
    >
      <p className="p-0 m-0">
        {value?.odds > 0 ? value?.odds : "-"}
      </p>

      <span>
        {value?.size > 0 ? value?.size : "-"}
      </span>
    </div>
  );
};

const formatMinMax = (min, max) => {
  return (
    <div
      className="fancy-min-max text-end"
      style={{ maxWidth: "100px" }}
    >
      <span>
        Min: {typeof min === "number" ? min.toFixed(2) : "-"}
      </span>

      <br />

      <span>
        {typeof max === "number"
          ? max / 100000 >= 1
            ? `${max / 100000}L`
            : max
          : "-"}
      </span>
    </div>
  );
};


const SuperOver3 = ({
  data,
  onSelect,
  selectedBet,
  stake,
  bookBet,
  bet_limit,
}) => {

  /* =========================================================
     COLLAPSE STATE
  ========================================================= */

  const [collapsedSections, setCollapsedSections] = useState({});


  /* =========================================================
     MOBILE STATE
  ========================================================= */

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };
  }, []);


  /* =========================================================
     TOGGLE COLLAPSE
  ========================================================= */

  const toggleSection = (key) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };


  /* =========================================================
     DATA CHECK
  ========================================================= */

  if (!data?.t2?.length) return null;


  return (
    <div className="superOver3">

      {data.t2.map((market, idx) => {

        const isBookmaker = market.mname === "Bookmaker";
        const isFancy = market.gtype === "fancy";

        const fancyOne = market?.section?.filter(
          (item) => item?.nat !== "Tie"
        );

        const fancyTie = market?.section?.filter(
          (item) => item?.nat === "Tie"
        );


        /* =====================================================
           UNIQUE COLLAPSE KEYS
        ===================================================== */

        const bookmakerKey = `${idx}-bookmaker`;
        const fancyKey = `${idx}-fancy`;
        const tieKey = `${idx}-tie`;
        const fancyOneKey = `${idx}-fancy1`;


        return (
          <div
            key={idx}
            className={
              fancyOne?.length > 0
                ? "market-7 full-w-tbl"
                : ""
            }
          >

            {/* =================================================
                BOOKMAKER
            ================================================= */}

            {isBookmaker && (
              <>
                <Title
                  label={market.mname}
                  className="mt-1"
                  collapsible={true}
                  isCollapsed={
                    !!collapsedSections[bookmakerKey]
                  }
                  onToggleCollapse={() =>
                    toggleSection(bookmakerKey)
                  }
                />

                {!collapsedSections[bookmakerKey] && (
                  <BookmakerTable
                    data={market}
                    onSelect={onSelect}
                    selectedBet={selectedBet}
                    stake={stake}
                    spotsData={bookBet?.spotsData?.find(
                      (d) => d?.mid === market?.mid
                    )}
                    isCasino={true}
                    renderMinMax={(min, max) =>
                      formatMinMax(min, max)
                    }
                  />
                )}
              </>
            )}


            {/* =================================================
                FANCY
            ================================================= */}

            {isFancy && (
              <>
                <Title
                  label={market.mname}
                  className="mt-1 casino-games Goal-Next"
                  collapsible={true}
                  isCollapsed={
                    !!collapsedSections[fancyKey]
                  }
                  onToggleCollapse={() =>
                    toggleSection(fancyKey)
                  }
                />

                {!collapsedSections[fancyKey] && (
                  <FancyBetsTable
                    data={{
                      ...market,
                      section: fancyOne,
                    }}
                    isPart={false}
                    onSelect={onSelect}
                    spotsData={bookBet?.spotsData?.find(
                      (d) => d?.mid === market?.mid
                    )}
                    isCasino={false}
                    renderMinMax={(min, max) =>
                      formatMinMax(min, max)
                    }
                  />
                )}
              </>
            )}


            {/* =================================================
                FANCY1 - TIE
            ================================================= */}

            {fancyTie?.length > 0 &&
              market?.gtype === "fancy1" && (
                <>
                  <Title
                    label="Tie"
                    className="mt-1 casino-games Goal-Next"
                    collapsible={true}
                    isCollapsed={
                      !!collapsedSections[tieKey]
                    }
                    onToggleCollapse={() =>
                      toggleSection(tieKey)
                    }
                  />

                  {!collapsedSections[tieKey] && (
                    <FancyBetsOneTable
                      data={{
                        ...market,
                        section: fancyTie,
                      }}
                      isPart={false}
                      onSelect={onSelect}
                      spotsData={bookBet?.spotsData?.find(
                        (d) => d?.mid === market?.mid
                      )}
                      isCasino={false}
                      renderMinMax={(min, max) =>
                        formatMinMax(min, max)
                      }
                    />
                  )}
                </>
              )}


            {/* =================================================
                FANCY1 - MAIN
            ================================================= */}

            {fancyOne?.length > 0 &&
              market?.gtype === "fancy1" && (
                <>
                  <Title
                    label={market.mname}
                    className="mt-1 casino-games Goal-Next"
                    collapsible={true}
                    isCollapsed={
                      !!collapsedSections[fancyOneKey]
                    }
                    onToggleCollapse={() =>
                      toggleSection(fancyOneKey)
                    }
                  />

                  {!collapsedSections[fancyOneKey] && (
                    <FancyBetsOneTable
                      data={{
                        ...market,
                        section: fancyOne,
                      }}
                      isPart={false}
                      onSelect={onSelect}
                      spotsData={bookBet?.spotsData?.find(
                        (d) => d?.mid === market?.mid
                      )}
                      isCasino={false}
                      renderMinMax={(min, max) =>
                        formatMinMax(min, max)
                      }
                    />
                  )}
                </>
              )}

          </div>
        );
      })}

    </div>
  );
};

export default SuperOver3;