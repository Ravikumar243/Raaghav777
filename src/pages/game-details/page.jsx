"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "./game-details.css";
import CasinoHeader from "@/components/CasinoHeader";
import Title from "@/components/Title";
import CommonTable from "@/components/CommonTable";
import PlaceBetBox from "@/components/PlaceBetBox";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  checkGameRequest,
  getButtonList,
  getCricketTvData,
  getCurrentIp,
  getGamePrivateData,
  getGamePrivateRecords,
  getHighlightProductData,
  getPlaceBet,
  getSportDetails,
  getSportsStream,
  placeBetRequest,
} from "@/services/dashboard";
import BookmakerTable from "@/components/BookmakerTable";
import FancyBetsTable from "@/components/FancyBetsTable";
import MatchTable from "@/components/MatchTable";
import OddEvenBetsTable from "@/components/OddEvenBetsTable";
import CricketCasinoTable from "@/components/CricketCasinoTable";
import FancyBetsOneTable from "@/components/FancyBetsOneTable";
import { Link } from "react-router-dom";
import Scorecard from "@/components/Scorecard";
import CasinoTitleHeaderMobile from "@/components/CasinoTitleHeaderMobile";
import { showToast } from "@/libs/toast-utilis";
import { useUser } from "@/Context/UserProvider";
import CommonModal from "@/components/CommonModal";
import {
  computeCashoutTwoRunnerBest,
  formatAmount,
  getLocalStorage,
  sport,
} from "@/libs/utils";
import { useDomainConfig } from "@/Context/DomainProvider";
import { apiClient } from "@/http-config/APIClient";
import axios from "axios";
import MyBetsModalContent from "@/components/MyBetsModalContent";

const GameDetailPage = () => {
  const { gameId, gameEtId } = useParams();
  const navigation = useNavigate();
  const { user, setIsLoading } = useUser();
  const config = useDomainConfig();
  const [gameRecord, setGameRecord] = useState(null);
  const [selectedBet, setSelectedBet] = useState(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [activeTab, setActiveTab] = useState("ODDS");
  const [stake, setStake] = useState(0);
  const [collapsedMarkets, setCollapsedMarkets] = useState({});
  const [gameDetailPrivate, setGameDetailPrivate] = useState(null);
  const [gameSportScoreDeltas, setGameSportScoreDeltas] = useState(null);
  const [bookBet, setBookBet] = useState(null);
  const [gameData, setGameData] = useState(null);
  const [highlightProduct, setHighlightProduct] = useState(null);
  const [buttonList, setButtonList] = useState(null);
  const [liveTvUrl, setLiveTvUrl] = useState(true);
  const cricketTvDetailsRef = useRef(null);
  const [graphicLiveTv, setGraphicLiveTv] = useState(null);
  const [currentIp, setCurrentId] = useState(null);
  const location = useLocation();
  const tv = location?.state?.tv;
  const [showScoreIframe, setShowScoreIframe] =
    useState(false);
  const [showTv, setShowTv] = useState(false);

  const [isLiveMatchCollapsed, setIsLiveMatchCollapsed] = useState(true);
  const [showMyBetsModal, setShowMyBetsModal] = useState(false);

  console.log(gameData, "gameDataklsjdlf")


  const fetchBookBet = async () => {
    try {
      const bookBet = await getPlaceBet(gameId, "pending");
      setBookBet(bookBet);
    } catch (error) { }
  };

  const toggleMarketCollapse = (marketKey) => {
    setCollapsedMarkets((prev) => ({
      ...prev,
      [marketKey]: !prev[marketKey],
    }));
  };

  // const fetchSportScoreDeltas = async () => {
  //   try {
  //     const isStarted = cricketTvDetailsRef?.current?.stime
  //       ? new Date() >= new Date(cricketTvDetailsRef?.current?.stime)
  //       : true;
  //     if (
  //       cricketTvDetailsRef?.current?.oldgmid &&
  //       gameEtId === "4" &&
  //       isStarted
  //     ) {
  //       const data = await getSportDetails({
  //         gmid: gameId,
  //         etid: gameEtId,
  //       });
  //       setGameSportScoreDeltas(data?.scoreboard);
  //     }
  //   } catch (error) { }
  // };
  const fetchGameDeltas = async (user) => {
    try {
      const payload = {
        etid: gameEtId,
        gmid: gameId,
      };

      const data = await getGamePrivateData(payload);
      cricketTvDetailsRef.current = data;
      setGameDetailPrivate(data);
      // if (
      //   data.tv &&
      //   data.gtv &&
      //   data.gtv > 0 &&
      //   user?.role === "demo"
      // ) {
      // fetchLiveGraphicTvUrl();
      // }
      // fetchSportScoreDeltas();
    } catch (error) {
      console.error("Error fetching game deltas:", error);
    }
  };
  const fetchHighlightProductData = async () => {
    try {
      const data = await getHighlightProductData();
      setHighlightProduct(data?.data);
    } catch (error) {
      console.error("Error fetching highlight product data:", error);
    }
  };
  const fetchButtonList = async (type = "game") => {
    try {
      const res = await getButtonList(type);
      setButtonList((pre) => ({ ...pre, [type]: res?.data }));
    } catch (error) { }
  };
  const fetchGameData = async () => {
    try {
      const payload = {
        etid: gameEtId,
        gmid: gameId,
        vir: true,
      };
      const data = await getGamePrivateRecords(payload);
      setGameData(data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching game deltas:", error);
      setIsLoading(false);
    }
  };


  const fetchCurrentIp = async () => {
    try {
      const currentIp = await getCurrentIp();
      setCurrentId(currentIp?.ip);
    } catch (error) { }
  };
  const checkGame = async () => {
    try {
      const res = await checkGameRequest({ gmid: gameId, etid: gameEtId });
      setGameRecord(res);
    } catch (error) {
      if (!error?.data?.isActive) {
        navigation("/");
      }
    }
  };
  useEffect(() => {
    setIsLoading(true);
    fetchCurrentIp();
    const data = getLocalStorage();
    const user = data?.user;
    if (!gameId && !gameId?.length > 0) {
      // update logic here or redirect to list
      // notFound();
    }
    let isMounted = true;
    let checkTimeout;

    const runFetch = async () => {
      await checkGame();
      if (isMounted) {
        checkTimeout = setTimeout(runFetch, 30000);
      }
    };

    runFetch();
    fetchGameDeltas(user);
    fetchGameData();
    if (user?.role?.length > 0) {
      fetchBookBet();
      fetchButtonList();
    }
    // const intervalGameScore = setInterval(() => {
    //   fetchSportScoreDeltas();
    // }, 10000);
    const interval = setInterval(() => {
      fetchGameData();
    }, 600);
    fetchHighlightProductData();
    return () => {
      clearInterval(interval);
      // clearInterval(intervalGameScore);
      clearTimeout(checkTimeout);
      isMounted = false;
    };
  }, [gameId]);
  useEffect(() => {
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

  const handleBetSelect = (bet, o, data, extraProps) => {
    if (!user?.role?.length > 0) {
      showToast.error("Please login to access!");
      return;
    }
    if (user?.betLock) {
      showToast.error("Your betting access is locked. Please contact support.");
      return;
    }
    setStake(0);
    setSelectedBet({ bet, odds: o, data, ...extraProps });
  };



  const handleBetSubmit = async (profit = 0, odds) => {
    const currentStake = Number(stake || 0);

    if (!currentStake || currentStake <= 0) {
      showToast.error("Please enter a valid stake.");
      return;
    }

    let min = ["match", "match1"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.min > 0
        ? selectedBet?.data?.min
        : selectedBet?.data?.min
      : selectedBet?.bet?.min;

    let max =
      selectedBet?.data?.gtype === "match"
        ? 100000
        : selectedBet?.data?.gtype === "match1"
          ? (
            selectedBet?.data?.maxb > 0
              ? selectedBet?.data?.maxb
              : selectedBet?.data?.max
          )
          : selectedBet?.bet?.max;

    try {
      const payload = {
        etid: gameEtId,
        cid: gameDetailPrivate?.cid,
        gameId: gameId,
        marketId: selectedBet?.data?.mid,
        sectionId: selectedBet?.bet?.sid,
        uRate: odds ?? selectedBet?.odds?.odds,
        oRate: odds ?? selectedBet?.odds?.odds,
        amount: stake,
        betType: selectedBet?.odds?.otype,
        nat: selectedBet?.bet?.nat,
        eventName: gameDetailPrivate?.ename,
        marketName: selectedBet?.data?.mname,
        sectionName: selectedBet?.bet?.nat,
        gType: selectedBet?.data?.gtype,
        profit: profit,
        size: selectedBet?.odds?.size,
        min: min,
        max: max,
        customBetType: selectedBet?.customBetType,
      };

      console.log("Place Bet Payload:", payload);

      // Backend will validate balance and exposure
      const response = await placeBetRequest(payload);

      showToast.success(
        response?.message || "Bet placed successfully"
      );

      await fetchBookBet();

      setSelectedBet(null);
      setStake(0);

    } catch (error) {
      showToast.error(
        error?.response?.data?.message ||
        error?.message ||
        "Unable to place bet"
      );
    }
  };


  const handleBetReset = () => {
    setSelectedBet(null);
    setStake(0);
  };
  const [scorecardUrl, setScorecardUrl] = useState("");
  const [isScorecardExpanded, setIsScorecardExpanded] = useState(false);




  const getDefaultScorecardHeight = (etid) => {
    if (String(etid) === "4") return 155;
    return ["1", "2", "8"].includes(String(etid)) ? 250 : 215;
  };

  const scorecardIframeRef = useRef(null);

  const lastMousePosRef = useRef({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  const [scorecardHeight, setScorecardHeight] = useState(
    getDefaultScorecardHeight(gameEtId)
  );

  useEffect(() => {
    setScorecardHeight(getDefaultScorecardHeight(gameEtId));
  }, [gameEtId]);

  // useEffect(() => {
  //   const getScorecardUrl = async () => {
  //     try {
  //       const response = await axios.get(import.meta.env.VITE_SCORECARD_API, {
  //         params: {
  //           key: import.meta.env.VITE_SCORECARD_KEY,
  //           etid: gameEtId,
  //           gmid: gameId,
  //         },
  //       });

  //       if (response.data?.scorecard_url) {
  //         setScorecardUrl(response.data.scorecard_url);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching scorecard:", error);
  //     }
  //   };

  //   if (gameId) {
  //     getScorecardUrl();
  //   }
  // }, [gameId]);

  // useEffect(() => {
  //   const handlePointer = (e) => {
  //     if (!scorecardIframeRef.current) return;

  //     const rect = scorecardIframeRef.current.getBoundingClientRect();

  //     lastMousePosRef.current = {
  //       x: e.clientX - rect.left,
  //       y: e.clientY - rect.top,
  //       width: rect.width,
  //       height: rect.height,
  //     };
  //   };

  //   window.addEventListener("pointermove", handlePointer, {
  //     passive: true,
  //   });

  //   window.addEventListener("pointerdown", handlePointer, {
  //     passive: true,
  //   });

  //   return () => {
  //     window.removeEventListener("pointermove", handlePointer);
  //     window.removeEventListener("pointerdown", handlePointer);
  //   };
  // }, []);

  // useEffect(() => {
  //   let focusResetTimer = null;

  //   const handleWindowBlur = () => {
  //     setTimeout(() => {
  //       if (document.activeElement === scorecardIframeRef.current) {
  //         setScorecardHeight((prev) => {
  //           const currentH = prev || 155;

  //           if (currentH <= 180) {
  //             return 280;
  //           }

  //           const { x, width } = lastMousePosRef.current;
  //           const xRatio = width > 0 ? x / width : 0.5;

  //           if (xRatio < 0.2) {
  //             return 280;
  //           }

  //           return 500;
  //         });

  //         clearTimeout(focusResetTimer);

  //         focusResetTimer = setTimeout(() => {
  //           try {
  //             scorecardIframeRef.current?.blur();
  //             window.focus();
  //           } catch { }
  //         }, 350);
  //       }
  //     }, 50);
  //   };

  //   window.addEventListener("blur", handleWindowBlur);

  //   return () => {
  //     clearTimeout(focusResetTimer);
  //     window.removeEventListener("blur", handleWindowBlur);
  //   };
  // }, []);


   const applyScorecardHeight = (val) => {
    let h = Math.round(val);
    if (h >= 40 && h <= 1500) {
      setScorecardHeight(h);
    }
  };

  const handleScorecardLoad = () => {
    // Send resize connect handshake to cloudfront scoreboard embed
    try {
      scorecardIframeRef.current?.contentWindow?.postMessage(
        { type: "scoreboard:resize:connect", version: 1 },
        "*"
      );
    } catch { }

    try {
      const doc = scorecardIframeRef.current?.contentDocument;
      if (doc && doc.body) {
        console.log("🔔 [Scorecard iframe is same-origin!] Attaching observers.");
        const updateHeight = () => {
          try {
            const h = doc.body.scrollHeight || doc.documentElement.scrollHeight || 0;
            if (h > 0) applyScorecardHeight(h);
          } catch { }
        };
        const observer = new MutationObserver(updateHeight);
        observer.observe(doc.body, { childList: true, subtree: true, attributes: true });
        doc.addEventListener("click", () => {
          setTimeout(updateHeight, 50);
          setTimeout(updateHeight, 250);
        });
        updateHeight();
      }
    } catch {
      // Cross-origin iframe (expected)
    }
  };

  useEffect(() => {
    const sendConnect = () => {
      try {
        scorecardIframeRef.current?.contentWindow?.postMessage(
          { type: "scoreboard:resize:connect", version: 1 },
          "*"
        );
      } catch { }
    };

    sendConnect();
    const t1 = setTimeout(sendConnect, 300);
    const t2 = setTimeout(sendConnect, 800);
    const t3 = setTimeout(sendConnect, 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [gameId, scorecardUrl]);

  useEffect(() => {
    const findHeightInObject = (obj, depth = 0) => {
      if (!obj || typeof obj !== "object" || depth > 3) return null;
      for (const key of Object.keys(obj)) {
        const val = obj[key];
        if (/height/i.test(key) || key === "h") {
          const num = parseFloat(val);
          if (!isNaN(num) && num >= 70 && num <= 2500) return num;
        }
        if (typeof val === "object" && val !== null) {
          const found = findHeightInObject(val, depth + 1);
          if (found !== null) return found;
        }
      }
      return null;
    };

    const handleScorecardMessage = (event) => {
      try {
        let data = event.data;
        if (!data) return;
        console.log("🔔 [Scorecard PostMessage Received]:", event.origin, data);

        // Direct cloudfront scoreboard embed resize protocol
        if (data?.type === "scoreboard:resize" && Number.isFinite(data?.height)) {
          const h = Math.round(data.height);
          if (h >= 40 && h <= 2500) {
            setScorecardHeight(h);
            return;
          }
        }

        // Parse JSON string if applicable
        if (typeof data === "string") {
          try {
            data = JSON.parse(data);
          } catch {
            // Check iframe-resizer format e.g. "[iFrameSizer]...:height:..."
            if (data.includes("[iFrameSizer]")) {
              const parts = data.split(":");
              for (let i = 1; i < parts.length; i++) {
                const h = parseFloat(parts[i]);
                if (!isNaN(h) && h >= 70 && h <= 2500) {
                  applyScorecardHeight(h);
                  return;
                }
              }
            }

            // Pattern like "height: 450" or "450" or "450px"
            const match = data.match(/(?:height|h)?[:=]?\s*(\d+(?:\.\d+)?)\s*(?:px)?$/i);
            if (match) {
              const val = parseFloat(match[1]);
              if (!isNaN(val) && val >= 70 && val <= 2500) {
                applyScorecardHeight(val);
                return;
              }
            }
          }
        }

        // Direct numeric message
        if (typeof data === "number") {
          if (data >= 70 && data <= 2500) {
            applyScorecardHeight(data);
            return;
          }
        }

        // Object payload
        if (typeof data === "object" && data !== null) {
          // 1. If exact height is found in the payload, use it
          const foundHeight = findHeightInObject(data);
          if (foundHeight !== null) {
            applyScorecardHeight(foundHeight);
            return;
          }

          // 2. Check for explicit tab names
          const tab = (data.tab || data.activeTab || data.selectedTab || data.name || data.type || "").toString().toLowerCase();
          if (tab) {
            if (
              tab.includes("lineup") ||
              tab.includes("squad") ||
              tab.includes("partnership") ||
              tab.includes("chart") ||
              tab.includes("scorecard") ||
              tab.includes("commentary")
            ) {
              applyScorecardHeight(470);
              return;
            } else if (tab.includes("score")) {
              applyScorecardHeight(295);
              return;
            }
          }

          // 3. Check for boolean expand/collapse actions
          if (data.expanded === false || data.isExpanded === false || data.type === "collapse" || data.action === "collapse") {
            applyScorecardHeight(155);
            return;
          }
          if (data.expanded === true || data.isExpanded === true || data.type === "expand" || data.action === "expand") {
            applyScorecardHeight(295);
            return;
          }
        }
      } catch (err) {
        console.error("Error handling scorecard message:", err);
      }
    };

    window.addEventListener("message", handleScorecardMessage);
    return () => {
      window.removeEventListener("message", handleScorecardMessage);
    };
  }, [gameEtId]);


  const [streamUrl, setStreamUrl] = useState("");
  const [streamLoading, setStreamLoading] = useState(false);
  const fetchCricketTvData = async () => {
    try {
      setStreamLoading(true);

      const res = await getCricketTvData({
        gmid: gameId,
      });
      setStreamUrl(res?.stream_url || "");
    } catch (error) {
      console.error("Error fetching cricket TV data:", error);
      setStreamUrl("");
    } finally {
      setStreamLoading(false);
    }
  };
  useEffect(() => {
    fetchCricketTvData();
  }, []);
  const liveTvIframe = useMemo(() => {
    if (!liveTvUrl) return null;
    return (
      <div className="live-tv">
        {tv === true && (
          // <iframe
          //   // src={`${import.meta.env.VITE_API_SPORTS_VIDEO_STREAMING_URL}?gmid=${gameDetailPrivate?.gmid ?? gameId}`}
          //   // src="https://live.cricketid.xyz/directStream?gmid=526545242&key=D247yfhffia1bjqbdj3821qdqd085313xadqd"
          //   src={`${import.meta.env.VITE_DTV_URL}?gmid=${gameDetailPrivate?.gmid ?? gameId}`}

          //   allow="autoplay"
          //   style={{ width: "100%", border: "0px" }}
          // ></iframe>
          <iframe
            src={streamUrl}
            allow="autoplay"
            style={{
              width: "100%",
              // height: "100%",
              border: "0",
            }}
          />
        )}
      </div>
    );
  }, [liveTvUrl, streamUrl, tv, gameDetailPrivate, gameId]);


  const bookBetting = useMemo(() => {
    return (
      bookBet?.bets?.map((item, index) => {
        const bettingClass = item?.betType === "lay" ? "lay" : "back";

        return {
          id: item?._id ?? item?.id ?? `${item?.gType}-${item?.sectionName}-${index}`,

          // Keep category information for dynamic tabs
          BetCategory: item?.gType ?? "normal",
          MarketName: item?.marketName ?? "",
          BetType: item?.betType ?? "",

          "Matched Bet": (
            <div className={bettingClass}>
              {`${item?.marketName === "TIED_MATCH" ? "TYE / " : ""
                }${item?.sectionName ?? ""} ${item?.gType === "fancy"
                  ? `/ ${item?.size ?? ""}`
                  : item?.gType === "oddeven"
                    ? item?.betType === "lay"
                      ? "ODD"
                      : "EVEN"
                    : ""
                }`}
            </div>
          ),

          Odds: <div className={bettingClass}>{item?.uRate ?? "-"}</div>,
          Stake: <div className={bettingClass}>{item?.amount ?? "-"}</div>,
        };
      }) ?? []
    );
  }, [bookBet]);


  const show_other_fancies = useMemo(() => {
    if (gameEtId === "1" || gameEtId === "2" || gameEtId === "8") {
      return config?.show_other_fancies
    }
    return true;
  }, [config, gameEtId]);

  const checkScoreAvailability = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_SPORTS_VIDEO_STREAMING_URL}?gmid=${gameId}`
      );

      const html = await res.text();

      const containsImg =
        html.includes("<img");

      const containsIframe =
        html.includes("<iframe");

      setShowScoreIframe(
        containsIframe && !containsImg
      );

    } catch (error) {


      setShowScoreIframe(false);
    }
  };
  useEffect(() => {
    if (tv === true && gameId) {
      checkScoreAvailability();
    }
  }, [tv, gameId]);

  // const fetchSportScoreDeltas = async () => {
  //   try {
  //     const res = await getSportDetails({
  //       etid: gameEtId,
  //       gmid: gameId,
  //     });

  //     if (res?.scorecard_url) {
  //       setScorecardUrl(res.scorecard_url);
  //     }
  //   } catch (err) {
  //     console.error("Stream API Error:", err);
  //     setScorecardUrl("");
  //   } finally {
  //     setStreamLoading(false);
  //   }
  // };

  const fetchSportScoreDeltas = async () => {
    try {
      const res = await getSportDetails({
        etid: gameEtId,
        gmid: gameId,
      });

      if (res?.scorecard_url) {
        setScorecardUrl(res.scorecard_url);
      }
    } catch (err) {
      console.error("Stream API Error:", err);
      setScorecardUrl("");
    } finally {
      setStreamLoading(false);
    }
  };

  useEffect(() => {
    fetchSportScoreDeltas()
  }, [])


  const handleHeaderTvClick = () => {
    setShowTv((prev) => {
      const next = !prev;

      // When TV is opened from CasinoHeader,
      // automatically expand the TV content.
      setIsLiveMatchCollapsed(!next);

      return next;
    });
  };

  return (
    <div className="casino-page w-100">
      <div className="center-container">
        <div className="casino-page-container ball-by-ball">
          {
            scorecardUrl &&
            activeTab === "ODDS" && (
              <div
                className={`scorestats ${["1", "2", "8"].includes(String(gameEtId)) ? "etid-250" : ""}`}
                data-etid={gameEtId}
                style={{
                  position: "relative",
                  height: scorecardHeight ? `${scorecardHeight}px` : `${getDefaultScorecardHeight(gameEtId)}px`,
                  minHeight: scorecardHeight ? `${scorecardHeight}px` : (["1", "2", "8"].includes(String(gameEtId)) ? "250px" : (String(gameEtId) === "4" ? "160px" : "125px")),
                  maxHeight: scorecardHeight ? `${scorecardHeight}px` : `${getDefaultScorecardHeight(gameEtId)}px`,
                  transition: "height 0.25s ease, max-height 0.25s ease",
                  overflow: "hidden",
                }}
              >
                {/* Toggle button overlay ONLY when expanded: clicking where the cursor is collapses back to 155px */}
                {/* {String(gameEtId) === "4" && (scorecardHeight || 155) > 180 && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setScorecardHeight(155);
                      if (scorecardIframeRef.current) {
                        try {
                          scorecardIframeRef.current.blur();
                        } catch { }
                      }
                    }}
                    style={{
                      position: "absolute",
                      top: "112px",
                      right: "0px",
                      width: "48px",
                      height: "40px",
                      cursor: "pointer",
                      zIndex: 10,
                      background: "transparent",
                    }}
                    title="Collapse scorecard"
                  />
                )} */}
                <iframe
                  ref={scorecardIframeRef}
                  onLoad={handleScorecardLoad}
                  // src={`https://scorecard.daimond-api.site/?etid=${gameEtId}&gmid=${gameId}${String(gameEtId) === "4" ? "&v=6&theme=dark" : ""
                  //   }`}
                  src={`https://dzfytm4o128av.cloudfront.net/embed/${gameId}?theme=dark`}
                  frameBorder="0"
                  scrolling="no"
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    border: 0,
                    overflow: "hidden",
                  }}
                ></iframe>
              </div>
            )
          }
          {
            user?.role?.length > 0 &&
            highlightProduct?.length > 0 &&
            highlightProduct?.map((item, index) => (
              <Link
                className="bet-nation-game-name blink-message"
                to={`/fantasy`}
                key={index}
              >
                <i className="fas fa-info-circle me-1"></i>
                <div>{item?.gameName}</div>
              </Link>
            ))}
          <CasinoHeader
            title={gameDetailPrivate?.ename ?? ""}
            onClick={null}
            showRoundId={false}
            roundId={gameDetailPrivate?.stime ?? ""}
            subTitle={gameDetailPrivate?.cname ?? ""}
            showTv={true}
            onTvClick={handleHeaderTvClick}
          />
          <CasinoTitleHeaderMobile
            activeTab={activeTab}
            placedBetCount={bookBet?.bets?.length ?? 0}
            gameTabLabel={"ODDS"}
            roundId={gameDetailPrivate?.stime ?? ""}
            onTabChange={setActiveTab}
          />
          {showTv && tv === true && (
            <div className="d-xl-none">
              <div className="mobile-live-match-box">

                <div className="mobile-live-match-header">
                  <span className="mobile-live-match-title">
                    Live Match
                  </span>

                  <button
                    type="button"
                    className={`mobile-live-tv-btn ${!isLiveMatchCollapsed ? "active" : ""
                      }`}
                    onClick={() =>
                      setIsLiveMatchCollapsed((prev) => !prev)
                    }
                    aria-label={
                      isLiveMatchCollapsed
                        ? "Show Live Match"
                        : "Hide Live Match"
                    }
                  >
                    <i className="fas fa-tv" />
                  </button>
                </div>

                {!isLiveMatchCollapsed && (
                  <div className="live-match-content expanded">
                    {user?.role === "demo" ? (
                      <img
                        src="/demolock1.webp"
                        alt="Live Match"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      liveTvIframe
                    )}
                  </div>
                )}

              </div>
            </div>
          )}

          {/* {tv === true &&
            showScoreIframe && (
              <div className="scorestats">
                <div className="scorestats">

                  <iframe
                    src={scorecardUrl}
                    frameBorder="0"
                    style={{ width: "100%", height: "100%" }}
                  ></iframe>
                </div>

              </div>
            )} */}
          {activeTab === "ODDS" ? (
            <div
              className={`casino-detail game-details-page-container position-relative ${sport?.[gameEtId]}`}
            >
              {gameData?.length > 0 &&
                gameData.map((item, index) => {

                  // Hide market if section has 1 or fewer entries
                  if (
                    !Array.isArray(item?.section) ||
                    item.section.length <= 1
                  ) {
                    return null;
                  }

                  // Your existing conditions
                  if (
                    !show_other_fancies &&
                    !["match_odds", "bookmaker"].includes(
                      item?.mname?.toLowerCase()
                    )
                  ) {
                    const isFootballUnder =
                      gameEtId === "1" &&
                      item?.mname?.toLowerCase()?.includes("under");

                    if (!isFootballUnder) return null;
                  }

                  const marketKey =
                    item?.mid || `${item?.mname}-${index}`;

                  const isMarketCollapsed =
                    !!collapsedMarkets[marketKey];

                  return (
                    <div
                      key={index}
                      className={`market-${item?.dtype} ${item?.gtype === "oddeven" || item?.gtype === "fancy1"
                        ? "full-w-tbl"
                        : ""
                        }`}
                    >
                      {item?.mname !== "OVER" && (
                        <Title
                          label={item?.mname}
                          isSuspended={item?.status === "SUSPENDED"}
                          className="mt-1 game-details-title"
                          collapsible={true}
                          isCollapsed={isMarketCollapsed}
                          onToggleCollapse={() =>
                            toggleMarketCollapse(marketKey)
                          }
                          min={item?.min}
                          max={
                            item?.gtype === "match"
                              ? 100000
                              : Number(item?.maxb) > 0
                                ? item?.maxb
                                : item?.max
                          }

                          cashout={gameDetailPrivate && gameDetailPrivate?.cname !== "Test Matches" && ["match1", "match"].includes(item?.gtype)}
                          cashoutDisabled={
                            !(bookBet?.bets?.some((bet) => String(bet?.marketId) === String(item?.mid)) ||
                              bookBet?.spotsData?.some((spot) => String(spot?.mid) === String(item?.mid)))
                          }
                          onCashOut={() => {
                            // if (item?.status === "SUSPENDED") {
                            //   return;
                            // }

                            const results = [];
                            const sections = item?.section || [];
                            const spotsData = bookBet?.spotsData?.find(
                              (bet) => String(bet?.mid) === String(item?.mid),
                            );

                            if (!spotsData || !sections.length) return;
                            const result = computeCashoutTwoRunnerBest(
                              spotsData.sdata,
                              item.section,
                              item?.gtype,
                            );
                            if (!result?.success) {
                              showToast.error(
                                result?.message || "You are not eligible for cashout!",
                              );
                              return;
                            }

                            const chosen = result.chosen;
                            if (!chosen) {
                              showToast.error("No cashout option available.");
                              return;
                            }
                            // Find the target section (team)
                            // const targetTeam = sections.find(
                            //   (s) => s.sid === chosen.targetSid,
                            // );

                            // if (!targetTeam) return;
                            const targetTeam = sections.find(
                              (s) => String(s.sid) === String(chosen.targetSid)
                            );

                            if (!targetTeam) {
                              showToast.error("Target team not found.");
                              return;
                            }
                            // Determine bet type from strategy ('backLower' -> 'back', 'layHigher' -> 'lay')
                            const betType = chosen.strategy.startsWith("back")
                              ? "back"
                              : "lay";

                            // Find/Construct the odds object expected by handleBetSelect
                            // We use the odds from chosen, but might need other props from the actual market odds entry
                            const marketOddsObj = targetTeam?.odds?.find(
                              (o) => o.otype === betType && o.odds > 0,
                            );

                            // Construct the odds object.
                            // IMPORTANT: Use chosen.odds and chosen.stake
                            const safeOdds = Number(chosen.odds);
                            // Ensure we pass a valid number for odds, falling back to 0 if NaN
                            const validOdds = Number.isFinite(safeOdds)
                              ? safeOdds
                              : 0;

                            const finalOddsObj = {
                              ...(marketOddsObj || {}),
                              odds: validOdds,
                              size: chosen.stake,
                              otype: betType,
                            };

                            const { odds: _collisionOdds, ...safeChosen } =
                              chosen;

                            // console.log("Cashout Debug: Chosen", chosen);
                            // console.log("Cashout Debug: Final Odds Obj", finalOddsObj, "SafeOdds:", safeOdds);
                            // console.log("chosen.stake", chosen.stake);

                            handleBetSelect(targetTeam, finalOddsObj, item, {
                              ...safeChosen,
                              customBetType: "cashoutBet",
                            });

                            setStake(chosen.stake);
                          }}
                        />
                      )}


                      {!isMarketCollapsed && (
                        <>
                          {item?.gtype === "match1" ? (
                            <BookmakerTable
                              data={item}
                              onSelect={handleBetSelect}
                              selectedBet={selectedBet}
                              stake={stake}
                              spotsData={bookBet?.spotsData?.find(
                                (data) => String(data?.mid) === String(item?.mid),
                              )}
                            // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                            />
                          ) : ["fancy", "meter", "khado"].includes(item?.gtype) ? (
                            <FancyBetsTable
                              data={item}
                              onSelect={handleBetSelect}
                              selectedBet={selectedBet}
                              stake={stake}
                              spotsData={bookBet?.spotsData?.find(
                                (data) => String(data?.mid) === String(item?.mid),
                              )}
                              isPart={item?.gtype !== "khado"}
                              isKhado={item?.gtype === "khado"}
                            // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                            />
                          ) : item?.gtype === "fancy1" ? (
                            <FancyBetsOneTable
                              data={item}
                              onSelect={handleBetSelect}
                              selectedBet={selectedBet}
                              stake={stake}
                              spotsData={bookBet?.spotsData?.find(
                                (data) => String(data?.mid) === String(item?.mid),
                              )}
                              bookBet={bookBet}
                            // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                            />
                          ) : item?.gtype === "match" ? (
                            <MatchTable
                              data={item}
                              onSelect={handleBetSelect}
                              selectedBet={selectedBet}
                              stake={stake}
                              spotsData={bookBet?.spotsData?.find(
                                (data) => String(data?.mid) === String(item?.mid),
                              )}
                              bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                            />

                          ) : item?.gtype === "oddeven" ? (
                            <OddEvenBetsTable
                              data={item}
                              onSelect={handleBetSelect}
                              spotsData={bookBet?.spotsData?.find(
                                (data) => String(data?.mid) === String(item?.mid),
                              )}
                              bookBet={bookBet}
                            // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                            />
                          ) : item?.gtype === "cricketcasino" ? (
                            <CricketCasinoTable
                              data={item}
                              onSelect={handleBetSelect}
                              spotsData={bookBet?.spotsData?.find(
                                (data) => String(data?.mid) === String(item?.mid),
                              )}
                              bookBet={bookBet}
                            // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                            />
                          ) : (
                            ""
                          )}
                        </>)}
                    </div>
                  )
                })}
            </div>
          ) : (
            <div className="pleased-bet-table-wrapper">
              <CommonTable
                columns={["Matched Bet", "Odds", "Stake"]}
                rows={bookBetting ?? []}
              />
            </div>
          )}


          {showMyBetsModal && (
            <CommonModal
              show={showMyBetsModal}
              onHide={() => setShowMyBetsModal(false)}
              title="My Bets"
              size="lg"
              className="my-bets-modal"
              defaultPadding="p-0"
            >
              <MyBetsModalContent rows={bookBetting ?? []} />
            </CommonModal>
          )}

        </div>
        {bookBetting.length > 0 && (
          <button
            type="button"
            className="floating-my-bets-btn"
            onClick={() => setShowMyBetsModal(true)}
          >
            <span>{bookBetting.length}</span>
          </button>
        )}
      </div>

      <div className="sidebar right-sidebar casino-right-sidebar">
        {/* {user?.role?.length > 0 &&
          highlightProduct?.length > 0 &&
          highlightProduct?.map((item, index) => (
            <Link
              className="bet-nation-game-name blink-message"
              to={`/casino/${item?.ename}`}
              key={index}
            >
              <i className="fas fa-info-circle me-1"></i>
              <div>{item?.fname}</div>
            </Link>
          ))} */}



        <div className="sidebar-box">
          {tv === true && (
            <div>
              <Title
                label="Live Match"
                collapsible={true}
                isCollapsed={isLiveMatchCollapsed}
                onClick={() =>
                  setIsLiveMatchCollapsed((prev) => !prev)
                }
                className="mt-0 cursor-pointer"
              // onClick={() => {
              //   setLiveTvUrl((prev) => !prev);
              // }}
              />

              <div
                className={`live-match-content ${isLiveMatchCollapsed ? "collapsed" : "expanded"
                  }`}
              >

                {user?.role === "demo" ? (
                  <img
                    src="/demolock1.webp"
                    alt="Live Match"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  liveTvIframe
                )}
              </div>
            </div>
          )}
        </div>
        {/* )} */}
        {!!selectedBet && (
          <div className="mb-1">
            <Title label="Bet Slip" className="mt-0" />
            <PlaceBetBox
              title={gameDetailPrivate?.ename ?? ""}
              selectedBet={selectedBet}
              stake={stake}
              setStake={setStake}
              onSubmit={handleBetSubmit}
              buttonList={buttonList}
              buttonListType={"game"}
              handleBetReset={handleBetReset}
              fetchButtonList={fetchButtonList}
              setSelectedBet={setSelectedBet}
            />
          </div>
        )}
        {isMobileView && (
          <CommonModal
            show={selectedBet}
            className="rules-model"
            onHide={handleBetReset}
            title="Bet Slip"
            size="lg"
            defaultPadding={`p-2 ${selectedBet?.odds?.otype === "lay" ? "lay" : "back"}`}
          >
            <PlaceBetBox
              title={gameDetailPrivate?.ename ?? ""}
              selectedBet={selectedBet}
              stake={stake}
              setStake={setStake}
              onSubmit={handleBetSubmit}
              buttonList={buttonList}
              buttonListType={"game"}
              handleBetReset={handleBetReset}
              fetchButtonList={fetchButtonList}
              setSelectedBet={setSelectedBet}
              isMobileView={isMobileView}
              bookBet={bookBet?.spotsData}
              className="game-details-place-bet"
            />
          </CommonModal>
        )}
        {!isMobileView && (
          <CommonModal
            show={!!selectedBet}
            className="rules-model"
            onHide={handleBetReset}
            title="Bet slip"
            size="md"
            defaultPadding={`p-2 ${selectedBet?.odds?.otype === "lay" ? "lay" : "back"
              }`}
          >
            <PlaceBetBox
              title={gameDetailPrivate?.ename ?? ""}
              selectedBet={selectedBet}
              stake={stake}
              setStake={setStake}
              onSubmit={handleBetSubmit}
              buttonList={buttonList}
              buttonListType="game"
              handleBetReset={handleBetReset}
              fetchButtonList={fetchButtonList}
              setSelectedBet={setSelectedBet}
              bookBet={bookBet?.spotsData}
            />
          </CommonModal>
        )}
        <Title label="My Bet" />
        <div className="pleased-bet-table-wrapper">
          <CommonTable
            columns={["Matched Bet", "Odds", "Stake"]}
            rows={bookBetting ?? []}
          />
          {/* {bookBet?.bets?.length > 0 && (
            <div style={{ padding: "10px", textAlign: "right", fontWeight: "bold", borderTop: "1px solid #ddd", marginTop: "10px" }}>
              <span>Total Stake: ₹{formatAmount((bookBet?.bets ?? []).reduce((sum, bet) => sum + (bet?.amount ?? 0), 0))}</span>
            </div>
          )} */}
        </div>


      </div>
    </div>
  );
};

export default GameDetailPage;