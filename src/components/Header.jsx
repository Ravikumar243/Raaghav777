import { Link, useLocation } from "react-router-dom";
import React, { useEffect, useMemo, useState } from "react";
import "./Header.css";
import { Dropdown } from "react-bootstrap";
import { showToast } from "@/libs/toast-utilis";
import { useUser } from "@/Context/UserProvider";
import { useNavigate } from "react-router-dom";
import CommonModal from "./CommonModal";
import PriceTabs from "./PriceTabs";
import { getButtonList } from "@/services/dashboard";
import CommonTable from "./CommonTable";
import AviatorLogo from "../assets/aviator.svg";
import {
  accessRulesRequest,
  demoLogin,
  getAllBets,
  getBanner,
  getRulesList,
} from "@/services/layout";
import { LOCALSTORAGE_KEY, sport, updateLocalStorage } from "@/libs/utils";
import SearchBar from "./casino-result/SearchBar";
import { useDomainConfig } from "@/Context/DomainProvider";
// import homeSvg from "../../public/v91/static/front/img/icons/home-solid.svg";
import { encryptPayload, getEnv } from "@/libs/crypto";
import { formatBalance } from "../libs/utils";
import { FaCog, FaMoon, FaSun } from "react-icons/fa";
import LoginForm from "@/pages/login/LoginForm";
import { changeTheme } from "@/libs/theme";

// const navLinks = [
//   { label: "Home", href: "/" },
//   { label: "Cricket", href: "/all-sports/4" },
//   { label: "Tennis", href: "/all-sports/2" },
//   { label: "Football", href: "/all-sports/1" },
//   { label: "Table Tennis", href: "/all-sports/8" },
//   // { label: "Baccarat", href: "/casino-list/LC/4/22" },
//   // { label: "32 Cards", href: "/casino-list/LC/4/24" },
//   // { label: "Teenpatti", href: "/casino-list/LC/4/20" },
//   // { label: "Poker", href: "/casino-list/LC/4/21" },
//   // { label: "Lucky 7", href: "/casino-list/LC/4/27" },
//   { label: "Baccarat", href: "/casino-list/baccarat" },
//   { label: "32 Cards", href: "/casino-list/32_Cards" },
//   { label: "Teenpatti", href: "/casino-list/teenpatti" },
//   { label: "Poker", href: "/casino-list/poker" },
//   { label: "Lucky 7", href: "/casino-list/Lucky_7" },
//   // { label: "Others", href: "/all-sports/other" },
//   { label: "Crash", href: "/casino-list/crash" },
// ];

const navLinks = [
  { label: "Crash", href: "/casino-list/crash" },
  { label: "Lottery", href: "/sports" },
  { label: "Exchange", href: "/sports" },
  { label: "Live Casino", href: "/our-casino" },
  { label: "Slots", href: "/slots-game" },
  { label: "Fantasy Games", href: "/sports" },
];

// const STORAGE_URL = getEnv("VITE_API_STORAGE");

const STORAGE_URL = "https://allpanelex.site/sport/";
// const STORAGE_URL = `${window.location.origin}/sport/`;

const Logo = ({ headerLogo }) => (
  <div className="logo-header">
    {/* <Link className="d-xl-none" to="/">
      <img
        src="/v91/static/front/img/icons/home-solid.svg"
        alt="home"
        className="home-svg me-1"
      />
    </Link> */}
    <Link to="/sports">
      {headerLogo ? (
        <img
          src={headerLogo}
          alt="Header Logo"
          className="main-header-logo"
        />
      ) : (
        <img src={headerLogo} alt="sport exchange Logo" className="main-header-logo" />
      )}
    </Link>
  </div>
);

const GuestOptions = ({ createDemoUser, config, onLoginClick, }) => (
  <>
    {/* <button
      className="btn-home-login btn-demo m-0 ms-md-1"
      onClick={createDemoUser}
    >
      Demo
    </button> */}
    <button
      type="button"
      className="btn-home-login m-0 ms-md-1 me-1"
      onClick={onLoginClick}
    >
      Login
    </button>
  </>
);

const UserOptions = ({
  showSearchInput,
  onSearchClick,
  onSignOut,
  userDetails,
  setButtonValueModalShow,
  showMarket,
  setShowMarket,
  handelRules,
  handelCloseRules,
  rules,
  showRules,
  fetchCurrentBet,
  bets,
  isMobileView,
  handelAccept,
  handelCancelRules,
  config,
}) => {
  const [selectedRules, setSelectedRules] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [expandedSport, setExpandedSport] = useState(null);
  const [expandedGameType, setExpandedGameType] = useState(null);

  const toggleSport = (sportIndex) => {
    setExpandedSport((prev) => (prev === sportIndex ? null : sportIndex));
    setExpandedGameType(null);
  };

  const toggleGameType = (key) => {
    setExpandedGameType((prev) => (prev === key ? null : key));
  };

  useEffect(() => {
    setSelectedRules(rules?.[0]);
  }, [rules]);


  return (
    <>
      {userDetails && userDetails?.username && (
        <SearchBar
          className={"d-none d-xl-block"}
          showSearchInput={showSearchInput}
          onSearchClick={onSearchClick}
        />
      )}

      <div className="header-rules ms-3">
        <div
          className="cursor-pointer"
          onClick={() => {
            handelRules(true);
          }}
        >
          <b>Rules</b>
        </div>
      </div>
      {config?.online_deposit_withdrawal &&
        userDetails &&
        userDetails?.role === "user" &&
        userDetails?.username && (
          <div className="ms-3 d-none d-xl-flex">
            <Link to="/deposit" className="btn btn-success me-1 rounded-0">
              Deposit
            </Link>
            <Link to="/withdraw" className="btn btn-danger rounded-0">
              Withdraw
            </Link>
          </div>
        )}
      <div className="user-balance mobile-user-balance">
        <div className="balance-info">
          <span>pts: {formatBalance(userDetails?.balance)}</span>
          <span> | </span>
          <span
            onClick={async () => {
              await fetchCurrentBet();
              setShowMarket(true);
            }}
            style={{ cursor: "pointer" }}
          >
            {formatBalance(userDetails?.exp)}
          </span>
        </div>
        <div>
          <Dropdown className="mobile-user-dropdown">
            <Dropdown.Toggle className="user-name user-name-responsive">
              <span className="user-icon">
                <i className="fas fa-user"></i>
              </span>
              <span className="userName">{userDetails?.username}</span>
              <i className="fas fa-chevron-down"></i>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {config?.online_deposit_withdrawal &&
                userDetails?.role === "user" && (
                  <>
                    <Dropdown.Item as={Link} to="/withdraw-statement">
                      Withdraw Statement
                    </Dropdown.Item>
                    <Dropdown.Item as={Link} to="/deposit-statement">
                      Deposit Statement
                    </Dropdown.Item>
                    {/* <Dropdown.Item as={Link} to="/bonus">
                      Bonus
                    </Dropdown.Item> */}
                  </>
                )}
              {/* {userDetails?.role === "user" && (
                <Dropdown.Item as={Link} to="/bonus">
                  Bonus
                </Dropdown.Item>
              )} */}
              <Dropdown.Item as={Link} to="/account-statement">
                Account Statement
              </Dropdown.Item>
              <Dropdown.Item as={Link} to="/current-bet">
                Current Bet
              </Dropdown.Item>
              {userDetails?.role === "user" && (
                <Dropdown.Item as={Link} to="/activity-log">
                  Activity Logs
                </Dropdown.Item>
              )}
              <Dropdown.Item as={Link} to="/casino-results">
                Casino Results
              </Dropdown.Item>
              {/* {userDetails?.role === "user" && (
                <Dropdown.Item as={Link} to="/live-casino-bets">
                  Live Casino Bets
                </Dropdown.Item>
              )} */}
              <Dropdown.Item onClick={() => setButtonValueModalShow(true)}>
                Set Button Values
              </Dropdown.Item>
              {userDetails?.role === "user" && (
                <>
                  <Dropdown.Item as={Link} to="/secure-auth">
                    Security Auth Verification
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/change-password">
                    Change Password
                  </Dropdown.Item>
                </>
              )}
              {isMobileView && (
                <Dropdown.Item onClick={handelRules}>Rules</Dropdown.Item>
              )}

              <Dropdown.Divider />
              <Dropdown.Item as="span" onClick={onSignOut}>
                SignOut
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>

      <Dropdown className="d-none d-xl-block">
        <Dropdown.Toggle
          id="dropdown-autoclose-true"
          className="user-name ms-3  dropdown-toggle"
        >
          {userDetails?.username} <i className="fas fa-chevron-down ms-1" />
        </Dropdown.Toggle>

        <Dropdown.Menu>
          {config?.online_deposit_withdrawal &&
            userDetails?.role === "user" && (
              <>
                <Dropdown.Item as={Link} to="/withdraw-statement">
                  Withdraw Statement
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/deposit-statement">
                  Deposit Statement
                </Dropdown.Item>
              </>
            )}
          {/* {userDetails?.role === "user" && (
            <Dropdown.Item as={Link} to="/bonus">
              Bonus
            </Dropdown.Item>
          )} */}
          <Dropdown.Item as={Link} to="/account-statement">
            Account Statement
          </Dropdown.Item>
          <Dropdown.Item as={Link} to="/current-bet">
            Current Bet
          </Dropdown.Item>
          {userDetails?.role === "user" && (
            <>
              {" "}
              <Dropdown.Item as={Link} to="/activity-log">
                Activity Logs
              </Dropdown.Item>
            </>
          )}
          <Dropdown.Item as={Link} to="/casino-results">
            Casino Results
          </Dropdown.Item>
          {/* {userDetails?.role === "user" && (
            <Dropdown.Item as={Link} to="/live-casino-bets">
              Live Casino Bets
            </Dropdown.Item>
          )} */}
          <Dropdown.Item onClick={() => setButtonValueModalShow(true)}>
            Set Button Values
          </Dropdown.Item>
          {userDetails?.role === "user" && (
            <>
              <Dropdown.Item as={Link} to="/secure-auth">
                Security Auth Verification
              </Dropdown.Item>
              <Dropdown.Item as={Link} to="/change-password">
                Change Password
              </Dropdown.Item>
            </>
          )}
          {isMobileView && (
            <Dropdown.Item onClick={handelRules}>Rules</Dropdown.Item>
          )}

          <Dropdown.Divider />
          <Dropdown.Item as="span" onClick={onSignOut}>
            SignOut
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      {/* <CommonModal
        show={showMarket}
        className="market-modal"
        onHide={() => setShowMarket(false)}
        title="My Market"
        size="xl"
        defaultPadding="p-2"
      >
        <CommonTable
          columns={["Event Type", "Event Name", "Match Name", "Trade"]}
          rows={bets?.map((item) => ({
            "Event Type": sport?.[item?.etid],
            "Event Name": (
              <Link
                onClick={() => {
                  setShowMarket(false);
                }}
                to={`/${item?.cType && item?.cType?.includes("cricketv")
                  ? `cricketv`
                  : item?.cType?.le
                    ? `virtual-cricket`
                    : `game-details`
                  }/${item?.etid}/${item?.gameId}`}
              >
                <span>{item?.eventName}</span>
              </Link>
            ),
            "Match Name": item?.marketName,
            Trade: item?.tradeCount,
          }))}
        />
      </CommonModal> */}


      <CommonModal
        show={showMarket}
        className="market-modal"
        onHide={() => setShowMarket(false)}
        title="My Market"
        size="xl"
        defaultPadding="p-2"
      >
        <div className="my-market-list">
          {Array.isArray(bets) && bets.length > 0 ? (
            <>
              {/* Single common match header */}
              <Link
                className="my-market-header"
                onClick={() => setShowMarket(false)}
                to={`/${bets[0]?.cType?.includes("cricketv")
                  ? "cricketv"
                  : bets[0]?.cType?.le
                    ? "virtual-cricket"
                    : "game-details"
                  }/${bets[0]?.etid}/${bets[0]?.gameId}`}
              >
                <div className="my-market-event-name">
                  {sport?.[bets[0]?.etid]} &gt; {bets[0]?.eventName}
                </div>

                <div className="my-market-date">
                  {bets[0]?.eventDate ??
                    bets[0]?.matchDate ??
                    bets[0]?.startDateTime ??
                    ""}
                </div>
              </Link>

              {/* All markets underneath the same header */}
              <div className="my-market-details-list">
                {bets.map((item, index) => (
                  <div className="my-market-details" key={item?.marketId ?? index}>
                    <span className="my-market-name">
                      {item?.marketName ?? "Normal"}
                    </span>

                    <span className="my-market-trade">
                      {item?.tradeCount ?? 0}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="my-market-empty">
              No market exposure available
            </div>
          )}
        </div>
      </CommonModal>


      <CommonModal
        show={showRules}
        backdrop={userDetails?.isAcceptRules ? true : "static"}
        className="login-rules-modal"
        onHide={() => {
          handelCloseRules();
          setExpandedSport(null);
          setExpandedGameType(null);

          if (!userDetails?.isAcceptRules) {
            handelCancelRules();
          }
        }}
        title="Rules"
        size="xl"
        defaultPadding="p-0"
      >
        <div className="login-rules-wrapper">

          {/* Language */}
          <div className="login-rules-language">
            <img src="https://cdn.926assets.com/wver/v242/static/front/img/flag_english.png" alt="English" />
            <span>English</span>
            <i className="fas fa-chevron-down"></i>
          </div>

          {/* Sports Accordion */}
          <div className="login-rules-list">

            {rules?.map((sport, sportIndex) => {
              const isSportOpen = expandedSport === sportIndex;

              return (
                <div className="login-rules-sport" key={sportIndex}>

                  {/* Sport Name */}
                  <div
                    className="login-rules-sport-title"
                    onClick={() => toggleSport(sportIndex)}
                  >
                    <i
                      className={`fas ${isSportOpen ? "fa-minus-circle" : "fa-plus-circle"
                        }`}
                    ></i>

                    <span>{sport?.etname}</span>
                  </div>

                  {/* Game Types */}
                  {isSportOpen && (
                    <div className="login-rules-game-list">

                      {sport?.gametypelist?.map((game, gameIndex) => {
                        const gameKey = `${sportIndex}-${gameIndex}`;
                        const isGameOpen = expandedGameType === gameKey;

                        return (
                          <div
                            className="login-rules-game"
                            key={gameKey}
                          >

                            {/* Game Type Title */}
                            <div
                              className="login-rules-game-title"
                              onClick={() => toggleGameType(gameKey)}
                            >
                              <i
                                className={`fas ${isGameOpen
                                  ? "fa-minus-circle"
                                  : "fa-plus-circle"
                                  }`}
                              ></i>

                              <span>{game?.gtype}</span>
                            </div>

                            {/* Rules Description */}
                            {isGameOpen && (
                              <div className="login-rules-description">

                                {game?.rulelist?.map((rule, ruleIndex) => {
                                  const isMainHeading = /^\s*\d+\s*\./.test(rule?.rule || "");

                                  return (
                                    <p
                                      key={ruleIndex}
                                      className={
                                        isMainHeading || rule?.rcolor === "2"
                                          ? "login-rule-danger"
                                          : ""
                                      }
                                    >
                                      {rule?.rule}
                                    </p>
                                  );
                                })}

                              </div>
                            )}

                          </div>
                        );
                      })}

                    </div>
                  )}

                </div>
              );
            })}

          </div>

          {/* Bottom Footer */}
          {!userDetails?.isAcceptRules && (
            <div className="login-rules-footer">

              <div className="login-rules-agreement">
                I agree all rules
              </div>

              <div className="login-rules-actions">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handelCancelRules}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="btn btn-success"
                  disabled={isLoading}
                  onClick={async () => {
                    setIsLoading(true);

                    try {
                      await handelAccept();
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                >
                  {isLoading ? "Please wait..." : "Accept"}
                </button>
              </div>

            </div>
          )}

        </div>
      </CommonModal>
    </>
  );
};

const Navigation = () => {
  const { sport, casino, showRulesModal,
    setShowRulesModal, } = useUser();
  const showSport = sport !== false;
  const showCasino = casino !== false;
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState("dark")

  // const changeTheme = (mode) => {
  //   setTheme(mode);
  //   localStorage.setItem("theme", mode);
  //   document.documentElement.setAttribute("data-theme", mode);
  // };

  const filteredLinks = navLinks.filter(({ label }) => {
    if (["Cricket", "Tennis", "Football", "Table Tennis"].includes(label)) {
      return showSport;
    }
    if (["Baccarat", "32 Cards", "Teenpatti", "Poker", "Lucky 7", "Crash"].includes(label)) {
      return showCasino;
    }
    return true;
  });

  return (
    <div className="header-bottom d-none d-xl-block">
      <nav className="navbar navbar-expand w-100 d-flex justify-content-between align-items-center">
        <div>

        </div>
        <ul className="navbar-nav">
          {filteredLinks.map(({ label, href }) => (
            <li key={href} className="nav-item">
              <Link
                className="nav-link d-flex align-items-center gap-2"
                to={href}
              >
                {label === "Crash" && (
                  <img
                    src={AviatorLogo}
                    alt="Aviator"
                    className="aviator-icon"
                  />
                )}
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="header-settings">
          <button
            className="settings-btn"
            onClick={() => setShowSettings(!showSettings)}
          >
            <FaCog />
          </button>

          <div className={`settings-panel ${showSettings ? "open" : ""}`}>
            <div className="settings-title">
              Theme
            </div>

            <div className="switch-theme">

              <div
                className={`theme-item ${theme === "dark" ? "active" : ""
                  }`}
                onClick={() => changeTheme("dark", setTheme)}
              >
                <span>Dark</span>
                <FaMoon />
              </div>

              <div
                className={`theme-item ${theme === "light" ? "active" : ""
                  }`}
                onClick={() => changeTheme("light", setTheme)}
              >
                <span>Light</span>
                <FaSun />
              </div>

            </div>
            <div className="settings-title">
              Language
            </div>
            <div className="switch-theme">

              <div
                className={`theme-item ${theme === "dark" ? "active" : ""
                  }`}
              >
                <span>English</span>

              </div>

              <div
                className={`theme-item ${theme === "light" ? "active" : ""
                  }`}

              >
                <span>मराठी</span>
              </div>
              <div
                className={`theme-item ${theme === "light" ? "active" : ""
                  }`}

              >
                <span>ગુજરાતી</span>
              </div>
              <div
                className={`theme-item ${theme === "light" ? "active" : ""
                  }`}

              >
                <span>தமிழ்</span>
              </div>
              <div
                className={`theme-item ${theme === "light" ? "active" : ""
                  }`}

              >
                <span>हिंदी</span>
              </div>

            </div>
          </div>
        </div>

      </nav>
    </div>
  );
};

const Header = ({ onMenuClick }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showMarket, setShowMarket] = useState(false);
  const [bets, setBets] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [setWelcome, setShowWelcome] = useState(false);
  const [bannerData, setBannerData] = useState(null);

  const [showRules, setShowRules] = useState(false);
  const [rules, setRules] = useState(null);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [buttonValueModalShow, setButtonValueModalShow] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [buttonList, setButtonList] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState("dark");

  // const changeTheme = (mode) => {
  //   setTheme(mode);
  //   localStorage.setItem("theme", mode);
  //   document.documentElement.setAttribute("data-theme", mode);
  // };


  const route = useNavigate();
  const {
    user,
    logout,
    isAcceptRules,
    setIsAcceptRules,
    fetchUser,
    updateAuth,
    setIsLoading: setIsGlobalLoader,
    showRulesModal,
    setShowRulesModal,
  } = useUser();


  const config = useDomainConfig();
  const navigate = useNavigate();
  const location = useLocation();

  const pathname = location.pathname;
  const isHomePage = pathname === "/sports";

  const IMG_URL = (import.meta.env.VITE_STORAGE_URL || "").replace(
    /\/+$/,
    ""
  );

  const logoUrl = config?.logo
    ? `${IMG_URL}/${String(config.logo).replace(/^\/+/, "")}`
    : "";


  const fetchWelcomeBanner = async (type) => {
    try {
      const res = await getBanner(type);
      if (res?.image_path) {
        setShowWelcome(true);
      }
      setBannerData(res);
    } catch (error) {
      setBannerData(null);
    }
  };

  useEffect(() => {
    const hasSeen = localStorage.getItem("seenPopup");
    if (!user?._id) {
      fetchWelcomeBanner("welcomeBanner");
      return;
    }

    if (!hasSeen) {
      fetchWelcomeBanner("authBanner");
      localStorage.setItem("seenPopup", "true");
    }
  }, [user]);

  const onSignOut = () => {
    // localStorage.setItem("self-signout", "true");
    logout();
    showToast.success("Logout Successfully");
    route("/");
    // setTimeout(() => {
    //   localStorage.removeItem("self-signout");
    // }, 1000 * 60);
  };

  useEffect(() => {
    if (isAcceptRules && !showRules) {
      handelRules();
    }
  }, [isAcceptRules, showRules]);

  const toggleDetails = () => setShowDetails((prev) => !prev);
  const toggleSearch = () => setShowSearchInput((prev) => !prev);

  const fetchCurrentBet = async () => {
    try {
      const response = await getAllBets({ type: "game" });
      const seen = {};

      response.forEach((bet) => {
        const mId = bet.marketId;
        if (!seen[mId]) {
          seen[mId] = { ...bet, tradeCount: 1 };
        } else {
          seen[mId].tradeCount += 1;
        }
      });

      setBets(Object.values(seen));
      if (response?.length > 0) {
        setShowMarket(true);
      }
    } catch (error) { }
  };

  const fetchButtonList = async (type = "game") => {
    try {
      const res = await getButtonList(type);
      setButtonList((pre) => ({ ...pre, [type]: res?.data }));
    } catch (error) { }
  };


  const handelRules = async (globalLoader = false) => {
    try {
      if (globalLoader) {
        setIsGlobalLoader(true);
      }
      const response = await getRulesList();

      const parsePlainTextRules = (text) => {
        const KNOWN_SPORTS = [
          "Football", "Horse racing", "E games", "Basketball", "MotoGP",
          "Chess", "VolleyBall", "IceHockey", "Tennis", "Badminton",
          "Cycling", "Mixed Martial Arts", "MotorBikes", "Athletics",
          "BasketBall 3x3", "sumo", "virtual sports", "handball", "cricket",
          "cricket casino", "Women's Premier League (WPL) Special 2026",
          "Ashes Special 2025-2026", "BBL SPECIAL 2025-2026",
          "Women's Big Bash League", "Indoor Cricket T10 League"
        ];

        const KNOWN_GAME_TYPES = [
          "bookmaker", "match", "fancy", "session", "special", "virtual sports",
          "test", "other event", "line market", "special events", "opening two player comparison events",
          "concussion in test", "total match- events (test)", "limited over events-test", "bowler wicket event's- test",
          "player ball event's- test", "limited over events-odi", "other event:- t20", "two boundaries bhav in single over",
          "1 Session", "2 Odi rule", "Bowler Session", "Inning Run Bhav Event", "Line Market",
          "No Boundaries Event", "Dot ball Event", "Power Surge Rule in Big Bash", "Badla Rule",
          "Man of the Match Rules", "Maximum Sixes by Team", "Maximum 6 or 10 over runs", "Batsman Match",
          "Opening Pair", "Our exchange Special", "Direction of First Boundary", "Fifty & Century by Batsman",
          "1st over Fancy", "Odd Even Fancy", "Next Man out", "Caught out", "Wkt & All out Fancy",
          "Test Match: Game Completed Fancy", "Meter Fancy", "Maximum Boundaries", "Khado:- Test",
          "Lunch Favourite", "Opening Two Player Comparison Events", "Inning Run Bhav Event"
        ];

        const lines = text.split(/\r?\n/);
        const result = [];
        let currentSport = null;
        let currentGameType = null;

        for (let line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;

          // Strip trailing punctuation like colons, dashes, etc. for better matching
          const cleanLine = trimmed.replace(/[:-]+$/, "").trim();
          const normalizedLine = cleanLine.toLowerCase();

          // Check if it is a sport name
          const matchedSport = KNOWN_SPORTS.find(
            (s) => s.toLowerCase() === normalizedLine
          );

          if (matchedSport) {
            currentSport = {
              etname: matchedSport,
              gametypelist: []
            };
            result.push(currentSport);
            currentGameType = null;
            continue;
          }

          // Check if it is a game type
          const matchedGameType = KNOWN_GAME_TYPES.find(
            (gt) => gt.toLowerCase().replace(/[:-]+$/, "").trim() === normalizedLine
          );

          if (matchedGameType && currentSport) {
            currentGameType = {
              gtype: cleanLine, // Keep the clean title format
              rulelist: []
            };
            currentSport.gametypelist.push(currentGameType);
            continue;
          }

          // If it's a rule
          if (currentSport) {
            if (!currentGameType) {
              currentGameType = {
                gtype: "General",
                rulelist: []
              };
              currentSport.gametypelist.push(currentGameType);
            }

            let rcolor = "1";
            if (trimmed.toLowerCase().includes("warning:") || trimmed.toLowerCase().includes("penalty")) {
              rcolor = "2";
            }

            currentGameType.rulelist.push({
              rule: trimmed,
              rcolor: rcolor
            });
          }
        }

        return [
          {
            lname: "english",
            slist: result
          }
        ];
      };

      const cleanAndParse = (data) => {
        if (typeof data === "string") {
          const cleaned = data
            .replace(/[\u0000\x00]/g, "")
            .replace(/^[\uFEFF\uFFFEÿþþÿ\s]+/, "");
          const trimmed = cleaned.trim();
          if ((trimmed.startsWith("[") && trimmed.endsWith("]")) || (trimmed.startsWith("{") && trimmed.endsWith("}"))) {
            try {
              const parsed = JSON.parse(trimmed);
              return cleanAndParse(parsed);
            } catch (e) {
              // If it failed to parse as JSON, treat it as raw plain text rules
              return parsePlainTextRules(cleaned);
            }
          }
          // If it is not a JSON string, it's raw plain text rules
          return parsePlainTextRules(cleaned);
        }
        if (Array.isArray(data)) {
          return data.map(cleanAndParse);
        }
        if (data !== null && typeof data === "object") {
          const cleanedObj = {};
          for (const key in data) {
            if (Object.prototype.hasOwnProperty.call(data, key)) {
              cleanedObj[key] = cleanAndParse(data[key]);
            }
          }
          return cleanedObj;
        }
        return data;
      };

      const cleanedResponse = cleanAndParse(response);

      let rulesList = null;
      if (Array.isArray(cleanedResponse)) {
        rulesList = cleanedResponse;
      } else if (cleanedResponse !== null && typeof cleanedResponse === "object") {
        if (Array.isArray(cleanedResponse.data)) {
          rulesList = cleanedResponse.data;
        } else if (Array.isArray(cleanedResponse.rules)) {
          rulesList = cleanedResponse.rules;
        } else if (cleanedResponse.data !== null && typeof cleanedResponse.data === "object") {
          if (Array.isArray(cleanedResponse.data.data)) {
            rulesList = cleanedResponse.data.data;
          }
        }
      }

      const englishRules = rulesList?.find
        ? rulesList.find((item) => item?.lname?.toLowerCase() === "english")?.slist
        : null;


      setRules(englishRules);
      setShowRules(true);
      setIsGlobalLoader(false);
    } catch (error) {
      console.error("Error in handelRules:", error);
      setIsGlobalLoader(false);
    }
  };


  const handelCloseRules = () => {
    setRules(null);
    setShowRules(false);
    setShowRulesModal(false);
  };

  useEffect(() => {
    // Function to check screen width
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 1200);
    };

    // Initial check
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // const handelAccept = async () => {
  //   await accessRulesRequest(user?._id);
  //   const updateUser = { ...user, isAcceptRules: true };
  //   updateLocalStorage("user", updateUser);
  //   handelCloseRules();
  // };

  const handelAccept = async () => {
    try {
      if (!user?._id) {
        showToast.error("Please login first");
        return;
      }

      await accessRulesRequest(user._id);

      const updateUser = {
        ...user,
        isAcceptRules: true,
      };

      updateLocalStorage("user", updateUser);

      // Reset rules trigger
      setIsAcceptRules(false);

      // Refresh latest user details
      await fetchUser();

      handelCloseRules();

      showToast.success("Rules accepted successfully");
      setShowRulesModal(false)
    } catch (error) {
      showToast.error(
        error?.response?.data?.message || "Failed to accept rules"
      );
    }
  };

  const handelCancelRules = () => {
    handelCloseRules();
    setIsAcceptRules(false);
    logout();
  };

  const createDemoUser = async () => {
    try {
      const res = await demoLogin();
      if (res?.user?._id) {
        const encryptToken = encryptPayload({
          accessToken: res?.accessToken,
          refreshToken: res?.refreshToken,
          user: res?.user,
        });
        localStorage.removeItem("seenPopup");
        localStorage.removeItem("self-signout");
        localStorage.setItem(LOCALSTORAGE_KEY, encryptToken);
        fetchUser();
        updateAuth(true);
        await route("/");
      }
    } catch (error) { }
  };

  const bannerImage = useMemo(() => {
    const imagePath = isMobileView
      ? (bannerData?.mobile_image_path ?? bannerData?.image_path)
      : bannerData?.image_path;
    return bannerData?.isThirdParty
      ? imagePath
      : `${STORAGE_URL}${imagePath}`;
  }, [bannerData, isMobileView]);


  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";

    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  return (
    <section className="header">
      <div className="header-top position-relative">
        <div className="d-flex">
          <button
            className="mobile-menu-btn d-xl-none"
            onClick={onMenuClick}
          >
            {isHomePage ? (
              <i className="fas fa-bars"></i>
            ) : (
              <i className="fas fa-home" onClick={(e) => {
                e.stopPropagation();
                navigate("/sports");
              }}></i>
            )}
          </button>

          <Logo headerLogo={logoUrl} />
        </div>
        <div className="user-details">
          {user && user?.username ? (
            <UserOptions
              userDetails={user}
              showSearchInput={showSearchInput}
              showMarket={showMarket}
              setShowMarket={setShowMarket}
              fetchCurrentBet={fetchCurrentBet}
              bets={bets}
              onSearchClick={toggleSearch}
              onSignOut={onSignOut}
              showRules={showRulesModal}
              handelRules={handelRules}
              handelCloseRules={handelCloseRules}
              rules={rules}
              isMobileView={isMobileView}
              handelAccept={handelAccept}
              config={config}
              handelCancelRules={handelCancelRules}
              setButtonValueModalShow={async () => {
                if (!buttonList?.game?.length > 0) {
                  await fetchButtonList("game");
                }
                if (!buttonList?.casino?.length > 0) {
                  await fetchButtonList("casino");
                }
                setButtonValueModalShow(true);
              }}
            />
          ) : (
            <GuestOptions createDemoUser={createDemoUser} config={config} onLoginClick={() => setShowLoginModal(true)} />
          )}

          <div
            className={`header-settings d-xl-none ms-auto ${user?.username ? "settings-user" : "settings-guest"
              }`}
          >
            <button
              className="settings-btn"
              onClick={() => setShowSettings(!showSettings)}
            >
              <FaCog />
            </button>

            <div className={`settings-panel ${showSettings ? "open" : ""}`}>
              <div className="settings-title">Theme</div>
              <div className="switch-theme">
                <div
                  className={`theme-item ${theme === "dark" ? "active" : ""}`}
                  onClick={() => changeTheme("dark", setTheme)}
                >
                  <span>Dark</span>
                  <FaMoon />
                </div>

                <div
                  className={`theme-item ${theme === "light" ? "active" : ""}`}
                  onClick={() => changeTheme("light", setTheme)}
                >
                  <span>Light</span>
                  <FaSun />
                </div>
              </div>

              <div className="settings-title">
                Language
              </div>
              <div className="switch-theme">

                <div
                  className={`theme-item ${theme === "dark" ? "active" : ""
                    }`}
                >
                  <span>English</span>

                </div>

                <div
                  className={`theme-item ${theme === "light" ? "active" : ""
                    }`}

                >
                  <span>मराठी</span>
                </div>
                <div
                  className={`theme-item ${theme === "light" ? "active" : ""
                    }`}

                >
                  <span>ગુજરાતી</span>
                </div>
                <div
                  className={`theme-item ${theme === "light" ? "active" : ""
                    }`}

                >
                  <span>தமிழ்</span>
                </div>
                <div
                  className={`theme-item ${theme === "light" ? "active" : ""
                    }`}

                >
                  <span>हिंदी</span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* <div className="d-flex news p-0 align-items-center m-0 mt-xl-0">

          <div className="d-flex align-items-center flex-grow-1">
          

            {config?.user_announcement && (
              <marquee scrollamount="3" style={{
                padding: "4px",
                background: "#ccc",
                color: "#363434",
              }}>
                {config?.user_announcement}
              </marquee>
            )}
          </div>
         <div className="mobile-announcement-icon">
    <i className="fas fa-bullhorn"></i>
  </div>


        </div> */}
        <div className={`news ${!user ? "news-guest" : "news-user"}`}>

          <div className="announcement-wrapper">

            {config?.user_announcement && (
              <marquee
                scrollAmount="3"
                className="announcement-marquee"
              >
                {config?.user_announcement}
              </marquee>
            )}

            <div className="mobile-announcement-icon">
              <img
                src="https://wver.sprintstaticdata.com/v239/static/front/img/icons/speaker.svg"
                alt="Announcement"
              />
            </div>

          </div>

        </div>
        {/* <div className="compact-btn-box">
          <button
            type="button"
            className="compact-demo-btn demo-btn"
            onClick={createDemoUser}
          >
            DEMO
          </button>
        </div> */}
      </div>

      <Navigation />
      <CommonModal
        show={buttonValueModalShow}
        onHide={() => setButtonValueModalShow(false)}
        title="Set Button Value"
        size="md"
      >
        <PriceTabs
          buttonList={buttonList}
          fetchButtonList={fetchButtonList}
          onClose={() => setButtonValueModalShow(false)}
        />
      </CommonModal>
      <CommonModal
        show={setWelcome}
        showHeader={false}
        className="welcome-modal"
        onHide={() => {
          setBannerData(null);
          setShowWelcome(false);
        }}
        size="lg"
        defaultPadding="p-0"
      >
        <div className="welcome-banner-wrapper">
          <button
            type="button"
            className="welcome-banner-close"
            onClick={() => {
              setBannerData(null);
              setShowWelcome(false);
            }}
            aria-label="Close"
          >
            &times;
          </button>

          <img
            src={bannerImage}
            className="img-fluid"
            alt="welcome-img"
          />
        </div>
      </CommonModal>

      <CommonModal
        show={showLoginModal}
        onHide={() => setShowLoginModal(false)}
        title="Login"
        className="login-modal"
        size="sm"
        defaultPadding="p-0"
      >
        <LoginForm
          compact={false}
          showDemo={false}
          showDownload={false}
          showFooter={false}
          modal={true}
          onClose={() => setShowLoginModal(false)}
        />
      </CommonModal>


    </section >
  );
};

export default Header;
