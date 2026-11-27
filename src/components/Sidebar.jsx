"use client";
import React, { useState, useEffect, } from "react";
import "./Sidebar.css"; // Optional: customize styles
import {
  Link,
  useLocation,
} from "react-router-dom";
import { useUser } from "@/Context/UserProvider";

import { useDomainConfig } from "@/Context/DomainProvider";
import SearchBar from "./casino-result/SearchBar";
import { SPORT_ICONS, RACING_ICONS } from "./SportsIcons";
import LatestEvents from "./LatestEvents";
import { useSportSelection } from "@/Context/SportSelectionContext";
import { getGameColor } from "./gameColors";

const STORAGE_URL = "https://sportexchange.online/sport/";

const Logo = ({ headerLogo }) => {
  const config = useDomainConfig();

  const IMG_URL = (import.meta.env.VITE_STORAGE_URL || "").replace(
    /\/+$/,
    ""
  );

  const logoUrl = config?.logo
    ? `${IMG_URL}/${String(config.logo).replace(/^\/+/, "")}`
    : "";


  return (
    <div className="logo-header">
      <Link to="/sports">
        {/* {config?.logo ? (
          <img
            src={`${STORAGE_URL}${config.logo}`}
            alt="Header Logo"
            className="main-header-logo"
          />
        ) : ( */}
        <img
          src={headerLogo}
          alt="sport exchange Logo"
          className="main-header-logo"
        />
        {/* )} */}
      </Link>
    </div>
  );
};


const getChildCount = (item) => {
  if (!item?.children?.length) {
    return 0;
  }

  return item.children.length;
};

const containsGame = (item, gmid) => {
  if (!item || !gmid) return false;

  // Current item is the game
  if (String(item?.gmid) === String(gmid)) {
    return true;
  }

  // Check all children recursively
  if (Array.isArray(item?.children)) {
    return item.children.some((child) =>
      containsGame(child, gmid)
    );
  }

  return false;
};

const AccordionItem = ({
  item,
  level = 0,
  activeEtid,
  onSportClick,
  parentEtid = null,
  parentName = null,
  gamePageEtid = null,
  gamePageGmid = null,
}) => {
  const rootEtid =
    level === 0 ? item?.etid : parentEtid;

  const rootName =
    level === 0 ? item?.name : parentName;

  const isActiveSport = false;



  const shouldOpenFromGame =
    gamePageGmid &&
    containsGame(item, gamePageGmid);

  const [isOpen, setIsOpen] = useState(
    Boolean(shouldOpenFromGame)
  );

  useEffect(() => {
    setIsOpen(Boolean(shouldOpenFromGame));
  }, [
    shouldOpenFromGame,
  ]);

  const childCount = getChildCount(item);

  const activeColor = getGameColor(rootName);

  const isInActiveGamePath =
    gamePageGmid &&
    containsGame(item, gamePageGmid);

  const isActiveGameItem =
    Boolean(isInActiveGamePath);

  const toggle = () => {
    setIsOpen((prev) => !prev);

    if (level === 0 && onSportClick) {
      onSportClick(item);
    }
  };

  const handleGameClick = () => {
    /*
     * Keep Cricket/Football/Tennis as the active sport,
     * but this does NOT open the sidebar by itself.
     *
     * The URL after navigation will open it.
     */
    if (onSportClick) {
      onSportClick({
        name: rootName,
        etid: rootEtid,
      });
    }
  };

  return (
    <div className={`accordion-section level-${level}`}>

      <div
        className={`accordion-header ${isActiveGameItem
          ? "active-sport-header"
          : ""
          }`}
        style={
          isActiveGameItem
            ? {
              backgroundColor: activeColor,
              color: "#fff",
            }
            : undefined
        }
        onClick={toggle}
      >

        {item?.children?.length > 0 ? (
          <div className="sport-title accordion-title">

            <div className="sport-left">

              {level === 0 && (
                <img
                  src={
                    SPORT_ICONS[item.etid] ||
                    "/game-icon/default.png"
                  }
                  alt={item.name}
                  className="sport-icon"
                />
              )}

              <span>
                {item.name}

                {childCount > 0 && (
                  <span className="sport-count">
                    ({childCount})
                  </span>
                )}
              </span>

            </div>

            {level >= 1 && (
              <span className="accordion-arrow">
                {isOpen ? (
                  <i className="fas fa-chevron-up" />
                ) : (
                  <i className="fas fa-chevron-down" />
                )}
              </span>
            )}

          </div>
        ) : (

          <Link
            to={`/${item?.iscc === 0
              ? "game-details"
              : item?.iscc === 1
                ? "cricketv"
                : "virtual-cricket"
              }/${item?.etid}/${item?.gmid}`}
            onClick={handleGameClick}
          >
            <div className="sport-title accordion-title">

              <div className="sport-left">

                {level === 0 && (
                  <img
                    src={
                      SPORT_ICONS[item.etid] ||
                      "/game-icon/default.png"
                    }
                    alt={item.name}
                    className="sport-icon"
                  />
                )}

                <span>{item.name}</span>

              </div>

            </div>
          </Link>
        )}

      </div>

      {isOpen && item?.children?.length > 0 && (
        <div
          className={`accordion-body ${level === 0
            ? "level0-body"
            : level === 1
              ? "level1-body"
              : ""
            }`}
        >

          {item.children.map((child, index) =>
            typeof child === "string" ? (
              <div
                className="accordion-item"
                key={index}
              >
                {child}
              </div>
            ) : (
              <AccordionItem
                key={index}
                item={child}
                level={level + 1}
                activeEtid={activeEtid}
                onSportClick={onSportClick}
                parentEtid={rootEtid}
                parentName={rootName}
                gamePageEtid={gamePageEtid}
                gamePageGmid={gamePageGmid}
              />
            )
          )}

        </div>
      )}

    </div>
  );
};

const SportsAccordion = ({ treeList, allList, isMobileOpen,
  onClose,
}) => {
  const {
    activeTab,
    activeEtid,
    setActiveTab,
    setActiveEtid,
  } = useSportSelection();
  const { user, sport, casino } = useUser();
  const config = useDomainConfig();
  const location = useLocation();

  const showSport = sport !== false;
  const showCasino = casino !== false;

  const IMG_URL = (import.meta.env.VITE_STORAGE_URL || "").replace(
    /\/+$/,
    ""
  );

  const logoUrl = config?.logo
    ? `${IMG_URL}/${String(config.logo).replace(/^\/+/, "")}`
    : "";

  const [openSections, setOpenSections] = useState({
    "All Sports": true,
    "Racing Sports": true,
    Others: true,
  });

  const pathParts = location.pathname.split("/");

  const isGamePage =
    location.pathname.startsWith("/game-details/") ||
    location.pathname.startsWith("/cricketv/") ||
    location.pathname.startsWith("/virtual-cricket/");

  const gamePageEtid = isGamePage
    ? pathParts[2]
    : null;

  const gamePageGmid = isGamePage
    ? pathParts[3]
    : null;

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const racingSports = ["Horse Racing", "Greyhound Racing"];

  if (!showSport) return null;

  return (
    <div
      className={`sidebar-wrapper ${isMobileOpen ? "mobile-open" : ""
        }`}
    >
      {/* Desktop Header */}
      <div className="desktop-sidebar-header">
        <div className="sidebar-logo">
          <Logo headerLogo={logoUrl} />
        </div>

        <div className="sidebar-search">
          {user ? (
            <SearchBar alwaysOpen />
          ) : (
            <div className="sidebar-fixture">
              <div className="fixture-title">
                Upcoming Fixure
              </div>

              <div className="fixture-body">
                <LatestEvents onlyTicker />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Header */}
      <div className="mobile-sidebar-header">
        <div className="mobile-search">
          <SearchBar alwaysOpen />
        </div>

        <button
          className="sidebar-close-btn"
          onClick={onClose}
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
      {showSport && (
        <div className="main-section">
          <div
            className="main-header"
          // onClick={() => toggleSection("Racing Sports")}
          >
            Racing Sports{" "}
            {/* <span>
              {openSections["Racing Sports"] ? (
                <i className="fas fa-chevron-up" style={{ fontSize: "13px" }} />
              ) : (
                <i className="fas fa-chevron-down" style={{ fontSize: "13px" }} />
              )}
            </span> */}
          </div>
          {openSections["Racing Sports"] && (
            <div className="main-body">
              {racingSports.map((sport, index) => (
                <div className="accordion-item accordion-item-normal sport-title" key={index}>
                  <img
                    src={RACING_ICONS[sport]}
                    alt={sport}
                    className="sport-icon"
                  />
                  <span>{sport}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* {showCasino && (
        <div className="main-section">
          <div className="main-header" onClick={() => toggleSection("Others")}>
            Others{" "}
            <span>
              {openSections["Others"] ? (
                <i className="fas fa-chevron-up" style={{ fontSize: "13px" }} />
              ) : (
                <i
                  className="fas fa-chevron-down"
                  style={{ fontSize: "13px" }}
                />
              )}
            </span>
          </div>
          {openSections["Others"] && (
            <div className="main-body">
              <Link to="/casino-list/crash">
                <div className="accordion-item accordion-item-normal">
                  Crash
                </div>
              </Link>
              {allList?.length > 0 &&
                allList?.map((item, index) => (
                  <Link to={`/casino-list/LC/${item?.ctype}`} key={index}>
                    <div className="accordion-item accordion-item-normal">
                      {item?.cname}
                    </div>
                  </Link>
                ))}
            </div>
          )}
        </div>
      )} */}

      {showSport && (
        <div className="main-section sports-section">
          <div
            className="main-header"
          // onClick={() => toggleSection("All Sports")}
          >
            <span>All Sports</span>

            {/* <span>
              {openSections["All Sports"] ? (
                <i className="fas fa-chevron-up" />
              ) : (
                <i className="fas fa-chevron-down" />
              )}
            </span> */}
          </div>

          {openSections["All Sports"] && (
            <div className="main-body sports-scroll">
              {treeList?.length > 0 &&
                treeList.map((sport, index) => (
                  <AccordionItem
                    key={index}
                    item={sport}
                    activeTab={activeTab}
                    activeEtid={activeEtid}
                    gamePageEtid={gamePageEtid}
                    gamePageGmid={gamePageGmid}
                    onSportClick={(item) => {
                      setActiveTab(item.name);
                      setActiveEtid(item.etid);
                    }}
                  />
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SportsAccordion;
