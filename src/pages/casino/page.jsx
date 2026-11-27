"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "./casino.css";
import VideoStreaming from "@/components/VideoStreaming";
import CasinoHeader from "@/components/CasinoHeader";
import Title from "@/components/Title";
import Remark from "@/components/Remark";
import CasinoLastResults from "@/components/CasinoLastResults";
import CommonTable from "@/components/CommonTable";
import PlaceBetBox from "@/components/PlaceBetBox";
import CommonModal from "@/components/CommonModal";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  casinoBetPlaceRequest,
  checkGameRequest,
  getButtonList,
  getCasinoGameData,
  getCasinoPlaceBet,
  getCasinoRightSideRules,
  getCasinoRules,
  getCasinoStream,
  getGraphicIv,
  getLastResultData,
  getPlaceBet,
  getSportDetails,
  placeBetRequest,
} from "@/services/dashboard";
import StatisticsBox from "@/components/StatisticsBox";
import { casinoComponentMap } from "@/libs/casinoComponentMap";
import CasinoTitleHeaderMobile from "@/components/CasinoTitleHeaderMobile";
import { showToast } from "@/libs/toast-utilis";
import { formatAmount, kbcLabel, renderMinMaxBox } from "@/libs/utils";
import CasinoBottomResult from "@/components/CasinoBottomResult";
import { lastCasinoResultRequest } from "@/services/layout";
import Scorecard from "@/components/Scorecard";
import DisconnectionModal from "@/components/DisconnectionModal";
import { useUser } from "@/Context/UserProvider";
import Flip from "@/components/CountdownTimer";
import CasinoRules from "@/components/CasinoRules";
import LottcardSidebar from "./LottcardSidebar";
import MyBetsModalContent from "@/components/MyBetsModalContent";
import Worli3TopMarkets from "@/components/Worli3TopMarkets";
import CasinoLastResultWorli3 from "@/components/CasinoLastResultWorli3";

const formatRulesHtml = (html) => {
  if (!html || typeof html !== "string") return html;

  return html
    .replace(/♥/g, '<span class="rules-red-suit">♥</span>')
    .replace(/♦/g, '<span class="rules-red-suit">♦</span>')
    .replace(/♠/g, '<span class="rules-black-suit">♠</span>')
    .replace(/♣/g, '<span class="rules-black-suit">♣</span>');
};

const RulesModal = React.memo(function RulesModal({
  show,
  record,
  onHide,
  title,
}) {
  const content = React.useMemo(() => {
    if (Array.isArray(record)) {
      return record.map((item, index) => (
        <div
          className="rules-wrapper"
          key={index}
          dangerouslySetInnerHTML={{ __html: item?.rules || item }}
        />
      ));
    }
    if (typeof record === "string") {
      return (
        <div
          className="rules-wrapper"
          dangerouslySetInnerHTML={{ __html: record }}
        />
      );
    }
    if (typeof record?.data === "string") {
      return (
        <div
          className="rules-wrapper"
          dangerouslySetInnerHTML={{ __html: record.data }}
        />
      );
    }
    if (Array.isArray(record?.data)) {
      return record.data.map((item, index) => (
        <div
          className="rules-wrapper"
          key={index}
          dangerouslySetInnerHTML={{ __html: item?.rules || item }}
        />
      ));
    }
    if (record?.rules) {
      return (
        <div
          className="rules-wrapper"
          dangerouslySetInnerHTML={{ __html: record.rules }}
        />
      );
    }
    return null;
  }, [record]);

  return (
    <CommonModal
      show={show}
      className="rules-model"
      onHide={onHide}
      title={title}
      size="lg"
    >
      {content}
    </CommonModal>
  );
});

const CasinoPage = () => {
  const params = useParams();
  const id = params?.gameId;
  const { user, setIsLoading } = useUser();
  const [selectedBet, setSelectedBet] = useState(null);
  const [showBottomResult, setShowBottomResult] = useState({
    isShow: false,
    record: null,
  });
  const [showLottcardSidebar, setShowLottcardSidebar] = useState(false);

  const [showMyBetsModal, setShowMyBetsModal] = useState(false);

  const lastScrollPosition = useRef(0);
  const ticking = useRef(false);

  const navigation = useNavigate();
  const location = useLocation();
  const [isInactive, setIsInactive] = useState(false);
  const [buttonList, setButtonList] = useState(null);
  const [gameRecord, setGameRecord] = useState(null);

  const [bookBet, setBookBet] = useState(null);
  const bookBetRef = useRef(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [stake, setStake] = useState(0);
  const [myBets, setMyBets] = useState([]);
  const [activeTab, setActiveTab] = useState("Game");
  const [rulesModalShow, setRulesModalShow] = useState({
    isShow: false,
    record: null,
  });
  const [casinoRule, setCasinoRule] = useState(null);
  const [gameDetailPrivate, setGameDetailPrivate] = useState(null);
  const [gameData, setGameData] = useState(null);
  const [lastResultData, setLastResultData] = useState(null);
  const [gameSportScoreDeltas, setGameSportScoreDeltas] = useState(null);
  const cricketTvDetailsRef = useRef(null);
  const gameEtId = id;
  const [lastResultCount, setLastResultCount] = useState(0);
  // const lastResultCount = useRef(0);
  const [selectedMarket, setSelectedMarket] = useState(null);
  const selectedMarketRef = useRef(null);

  console.log(gameData,"gameDataksjdkf")

  const isVideoPage = location.pathname.includes("/casino");

  // const fetchSportScoreDeltas = async () => {
  //   try {
  //     if (cricketTvDetailsRef?.current?.oldgmid) {
  //       const data = await getSportDetails({
  //         etid: "casino",
  //         gmid: id,
  //       });
  //       setGameSportScoreDeltas(data?.scoreboard);
  //     }
  //   } catch (error) { }
  // };

  const roundId =
    (gameData ?? gameData?.t1)?.mid ??
    gameData?.t1?.oldgmid ??
    "";

  const getScorecardUrl = (roundId) => {
    if (!roundId) return "";

    const params = new URLSearchParams({
      etid: "4",
      gmid: String(roundId),
      v: "7",
    });

    return `https://scorecard.daimond-api.site/?${params.toString()}`;
  };

  const scorecardUrl = getScorecardUrl(roundId);

  useEffect(() => {
    // Only run this behavior for Lottcard
    if (id !== "lottcard") {
      setShowLottcardSidebar(false);
      return;
    }


    const fetchSportScoreDeltas = async () => {
      try {
        // if (!id) return;

        // const data = await getSportDetails({
        //   etid: "casino",
        //   gmid: id,
        // });



        setGameSportScoreDeltas(scorecardUrl)

        // if (data?.scorecard_url) {
        //   setGameSportScoreDeltas(data.scorecard_url);
        // } else {
        //   setGameSportScoreDeltas(null);
        // }
      } catch (error) {
        console.error("Scorecard API Error:", error);
        setGameSportScoreDeltas(null);
      }
    };

    const getScrollPosition = (target) => {
      if (
        target === window ||
        target === document ||
        target === document.documentElement ||
        target === document.body
      ) {
        return window.scrollY || window.pageYOffset || 0;
      }

      if (target && typeof target.scrollTop === "number") {
        return target.scrollTop;
      }

      return 0;
    };

    const handleScroll = (event) => {
      // Ignore all scroll events coming from modal
      const target = event.target;

      if (target?.closest?.(".modal")) {
        return;
      }

      if (ticking.current) return;

      ticking.current = true;

      requestAnimationFrame(() => {
        const currentScrollPosition = getScrollPosition(target);

        const difference =
          currentScrollPosition - lastScrollPosition.current;

        if (Math.abs(difference) > 3) {
          if (difference > 0) {
            // Scroll down
            setShowLottcardSidebar(true);
          } else {
            // Scroll up
            setShowLottcardSidebar(false);
          }

          lastScrollPosition.current = currentScrollPosition;
        }

        ticking.current = false;
      });
    };
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });

    fetchSportScoreDeltas();

    return () => {
      document.removeEventListener("scroll", handleScroll, {
        capture: true,
      });
    };
  }, [id]);

  // useEffect(() => {
  //   fetchSportScoreDeltas()
  // }, [])


  const fetchBookBet = async (mid, gmid) => {
    try {
      let bookBet = null;
      if (gmid) {
        bookBet = await getPlaceBet(gmid, "pending");
      } else {
        bookBet = await getCasinoPlaceBet(mid, gameEtId, "pending");
      }
      setBookBet(bookBet);
      bookBetRef.current = bookBet;
    } catch (error) { }
  };
  const fetchGameDeltas = async () => {
    try {
      const payload = {
        type: gameEtId,
      };
      const data = await getCasinoGameData(payload);
      setGameDetailPrivate(data);
    } catch (error) {
      console.error("Error fetching game deltas:", error);
    }
  };

  const lastMarketKey = useRef(null);
  const fetchGameData = async (isInitial = false) => {
    try {
      const payload = {
        type: gameEtId,
      };
      const selectedJoker = bookBetRef?.current?.bets?.find(
        (item) => item?.selected?.length > 0,
      );
      const joker = Number(selectedJoker?.selected ?? 14);
      if (gameEtId === "joker1") {
        payload["j"] = joker;
      }
      // ========== REPLACE the isArray block inside fetchGameData ==========
      const data = await getCasinoGameData(payload);
      const isArray = Array.isArray(data);
      let activeItem = null;

      if (isArray) {
        // Keep the market the user already selected
        if (selectedMarketRef.current) {
          const prev = selectedMarketRef.current;
          activeItem =
            data.find((m) => String(m?.mid) === String(prev?.mid)) ||
            data.find((m) => String(m?.mname) === String(prev?.mname)) ||
            null;
        }

        // First load → pick first OPEN market
        if (!activeItem && data.length > 0) {
          activeItem =
            data.find((m) => String(m?.mtype || "").toUpperCase() === "OPEN") ||
            data[0];
        }

        // Always write the FRESH object so ptime / mtype stay up-to-date
        if (activeItem) {
          selectedMarketRef.current = activeItem;
          setSelectedMarket(activeItem);
        }
      }

      const lastTime = isArray ? (activeItem?.lt ?? 0) : (data?.lt ?? data?.t1?.lt);
      const fullTime = isArray ? (activeItem?.ft ?? 0) : (data?.ft ?? data?.t1?.ft);
      const marketId = isArray
        ? activeItem?.mid
        : (data?.mid ?? data?.t1?.mid ?? data?.t1?.oldgmid);

      const lastMarketId =
        lastMarketKey?.current && lastMarketKey?.current !== marketId;
      lastMarketKey.current = marketId;
      if (data?.isLastResult || isInitial || lastMarketId) {
        const lastResult = await getLastResultData({ gType: gameEtId });
        fetchBookBet(marketId, data?.t1?.gmid);
        setLastResultData({ ...lastResult });
        setSelectedBet(null);
        setLastResultCount(Number(lastTime || 0));
        if (
          !["roulette11", "ourroullete", "roulette13", "roulette12"].includes(
            gameEtId,
          )
        ) {
          setStake(0);
        }
        if (!!selectedBet?.selected) {
          selectedBet?.selected?.clear();
        }
      }
      if (isInitial) {
        setLastResultCount(Number(lastTime || 0));
      } else if (lastTime === fullTime || lastTime === 29 || lastTime === "29" || lastTime === 28 || lastTime === "28") {
        setLastResultCount(Number(fullTime || 0));
      } else if (lastTime === 0) {
        setLastResultCount(0);
      }

      cricketTvDetailsRef.current = data.t1;
      setGameData(data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching game deltas:", error);
      setIsLoading(false);
    }
  };

  const fetchButtonList = async (type = "casino") => {
    try {
      const res = await getButtonList(type);
      setButtonList((pre) => ({ ...pre, [type]: res?.data }));
    } catch (error) { }
  };

  const fetchCasinoRule = async () => {
    try {
      const rule = await getCasinoRightSideRules({ type: id });
      setCasinoRule(rule);
    } catch (error) { }
  };

  const checkGame = async () => {
    try {
      const res = await checkGameRequest({ gmid: id });
      setGameRecord(res);
    } catch (error) {
      // if (!error?.data?.isActive) {
      //   navigation("/");
      // }
    }
  };
  useEffect(() => {
    setIsLoading(true);
    if (!id && !id?.length > 0) {
      // update logic here or redirect to list
      // notFound();
    }
    fetchGameDeltas();
    if (
      [
        "teen20c",
        "teen20",
        "teen20v1",
        "pteen20",
        "tteen20",
        "teen8",
        "poker",
        "patti2",
        "teensin",
        "teen20b",
        "teenmuf",
      ].includes(id)
    ) {
      fetchCasinoRule();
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
    fetchButtonList();
    fetchGameData(true);
    let intervalGameScore;
    if (["superover3", "superover", "cricketv3"].includes(id)) {
      // fetchSportScoreDeltas();
      // intervalGameScore = setInterval(() => {
      //   fetchSportScoreDeltas();
      // }, 10000);
    }

    const interval = setInterval(() => {
      fetchGameData();
    }, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(checkTimeout);
      isMounted = false;
      // if (intervalGameScore) clearInterval(intervalGameScore);
    };
  }, [id]);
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
  const handleBetReset = () => {
    setSelectedBet(null);
    setStake(0);
    if (!!selectedBet?.selected) {
      selectedBet?.selected?.clear();
    }
  };


  const handleBetSelect = async (bet, data, gameData, selected) => {

    if (!user?.role?.length) {
      showToast.error("Please login to access!");
      return;
    }

    if (user?.betLock) {
      showToast.error(
        "Your betting access is locked. Please contact support."
      );
      return;
    }

    const odds = bet?.otype === "lay" ? bet?.l : bet?.b;
    const numericOdds = Number(odds);


    if (gameEtId === "worli2") {
      const numericOdds = Number(
        bet?.otype === "lay" ? bet?.l : bet?.b
      );

      if (
        bet?.gstatus === "SUSPENDED" ||
        !Number.isFinite(numericOdds) ||
        numericOdds <= 0
      ) {
        showToast.error("Selected option has invalid odds.");
        return;
      }

      setStake(0);

      setSelectedBet({
        bet: {
          ...bet,
          b: numericOdds,
          otype: "back",
        },
        data,
        odds: {
          odds: numericOdds,
          otype: "back",
        },
        selected,
      });

      return;
    }

    // LOTTCARD → instant bet (video jaisa)
    if (gameEtId === "lottcard") {
      if (bet?.gstatus === "SUSPENDED") return;

      const amount = Number(bet?.amount || stake || 0);
      if (!amount || amount <= 0) {
        showToast.error("Please select chip amount");
        return;
      }

      try {
        const payload = {
          subType: gameEtId,
          marketId: data?.mid ?? data?.t1?.mid,
          sectionId: bet?.sid,
          subId: bet?.subId ?? 0,
          uRate: bet?.b || 1,
          amount: amount,
          betType: "back",
          gType: data?.gtype ?? gameEtId,
          sectionName: bet?.nat,
          min: bet?.min,
          max: bet?.max,
          selected: selected?.value
            ? Array.isArray(selected.value)
              ? selected.value.join("")
              : selected.value
            : undefined,
        };

        // random bet
        if (bet?.ucard && bet?.type === "random") {
          payload.ucard = bet.ucard;
          payload.type = "random";
        }

        const response = await casinoBetPlaceRequest(payload);
        showToast.success(response?.message || "Bet placed Successfully");

        fetchBookBet(
          data?.mid ?? data?.t1?.mid ?? data?.t1?.oldgmid,
          data?.t1?.gmid
        );
      } catch (error) {
        showToast.error(error?.message || "Bet failed");
      }

      setSelectedBet(null);
      return;
    }


    // WORLI3 - DIRECT / INSTANT BET
    if (gameEtId === "worli3") {
      const marketId =
        data?.mid ??
        data?.oldgmid ??
        selectedMarket?.mid ??
        selectedMarket?.oldgmid ??
        gameData?.mid ??
        gameData?.t1?.mid ??
        gameData?.t1?.oldgmid;

      const amount = Number(bet?.amount || 0);
      const odds = Number(bet?.b || 0);

      if (!marketId) {
        showToast.error(
          "Selected casino market not found. Please refresh and try again."
        );
        return;
      }

      if (!amount || amount <= 0) {
        showToast.error("Please select coin amount");
        return;
      }

      if (!Number.isFinite(odds) || odds <= 0) {
        showToast.error("Invalid odds. Please try again.");
        return;
      }

      if (bet?.gstatus === "SUSPENDED") {
        showToast.error("Selected market is suspended.");
        return;
      }

      if (totalMatchedBetAmount + amount > Number(user?.balance || 0)) {
        showToast.error(
          "Total bet amount cannot be greater than your available balance."
        );
        return;
      }

      try {
        const payload = {
          subType: "worli3",
          marketId: marketId,
          sectionId: bet?.sid,
          subId: bet?.subId ?? 0,
          uRate: odds,
          amount: amount,
          betType: "back",
          gType: data?.gtype || "worli3",
          sectionName: bet?.nat,
          min: bet?.min,
          max: bet?.max,
          selected: Array.isArray(selected?.value)
            ? selected.value.join("")
            : selected?.value,
        };

        console.log("WORLI3 BET PAYLOAD:", payload);

        const response = await casinoBetPlaceRequest(payload);

        showToast.success(
          response?.message || "Bet placed successfully"
        );

        // Refresh matched bets using the selected market
        await fetchBookBet(marketId);

        // Clear selection after successful betting
        selected?.clear?.();
        setSelectedBet(null);
        setStake(0);

      } catch (error) {
        console.error("WORLI3 BET ERROR:", error);

        showToast.error(
          error?.message || "Bet failed. Please try again."
        );
      }

      return;
    }


    // Keep the existing behavior for other games
    if (
      ["roulette11", "ourroullete", "roulette13", "roulette12"].includes(
        gameEtId
      )
    ) {
      if (bet?.gstatus === "SUSPENDED" || !(numericOdds > 0)) {
        return;
      }

      try {
        const payload = {
          subType: gameEtId,
          marketId: data?.mid,
          sectionId: bet?.i,
          subId: 0,
          uRate: odds,
          amount: stake,
          betType: bet?.otype ?? "back",
          gType: data?.gtype ?? gameEtId,
          sectionName: bet?.n,
          min: data?.min,
          max: data?.max,
        };

        const response = await casinoBetPlaceRequest(payload);
        showToast.success(response?.message);
        fetchBookBet(data?.mid);
      } catch (error) {
        showToast.error(error?.message);
      }

      setSelectedBet(null);
      return;
    }

    if (
      ["superover3", "superover2", "superover", "cricketv3"].includes(
        gameEtId
      )
    ) {
      setStake(0);
      setSelectedBet({ bet, odds: data, data: gameData, selected });
      return;
    }

    if (bet?.gstatus === "SUSPENDED" || !(numericOdds > 0)) {
      return;
    }

    setStake(0);
    setSelectedBet({
      bet,
      data,
      odds: {
        odds: numericOdds,
        otype: bet?.otype,
      },
      selected,
    });
  };

  const handleBetSubmit = async (profit = 0) => {
    if (!user?.role?.length > 0) {
      showToast.error("Please login to access!");
      return;
    }
    if (user?.betLock) {
      showToast.error("Your betting access is locked. Please contact support.");
      return;
    }

    if (
      ["superover3", "superover2", "superover", "cricketv3"].includes(gameEtId)
    ) {
      await handleGameBettingSubmit(profit);
    } else {
      await handleCasinoBetSubmit(profit);
    }
  };
  const totalMatchedBetAmount = useMemo(() => {
    return (bookBet?.bets || []).reduce(
      (total, item) => total + Number(item?.amount || 0),
      0
    );
  }, [bookBet?.bets]);

  const handleGameBettingSubmit = async (profit = 0) => {
    const min = ["match", "match1"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.min > 0
        ? selectedBet?.data?.min
        : selectedBet?.data?.minb
      : selectedBet?.bet?.min;
    const max = ["match", "match1"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.max > 0
        ? selectedBet?.data?.max
        : selectedBet?.data?.maxb
      : selectedBet?.bet?.max;
    const currentBetAmount = Number(stake || 0);
    const availableBalance = Number(user?.balance || 0);

    if (totalMatchedBetAmount + currentBetAmount > availableBalance) {
      showToast.error("Total bet amount cannot be greater than your available balance.");
      return;
    }
    // Exposure validation
    const exposureLimit = Number(user?.exp_limit || 0);
    const currentExposure = Number(user?.exp_limit || 0);
    const remainingExposure = exposureLimit - currentExposure;

    if (
      currentBetAmount > exposureLimit
    ) {
      showToast.error("Exposure limit exceeded.");
      return;
    }
    // const min = gameRecord?.bet_limit?.casino?.min ?? 0;
    // const max = gameRecord?.bet_limit?.casino?.max ?? 0;
    try {
      const payload = {
        etid: gameData?.t1?.etid,
        cid: gameData?.t1?.cid,
        cType: gameData?.t1?.gtype,
        gameId: gameData?.t1?.gmid,
        marketId: selectedBet?.data?.mid,
        sectionId: selectedBet?.bet?.sid,
        uRate: selectedBet?.odds?.odds,
        oRate: selectedBet?.odds?.odds,
        amount: stake,
        betType: selectedBet?.odds?.otype,
        eventName: gameData?.t1?.ename,
        marketName: selectedBet?.data?.mname,
        sectionName: selectedBet?.bet?.nat,
        gType: selectedBet?.data?.gtype ?? gameEtId,
        profit: profit,
        size: selectedBet?.odds?.size,
        min: min,
        max: max,
        liveBook: {
          [selectedBet?.data?.mid]: ["match", "match1"].includes(
            selectedBet?.data?.gtype,
          )
            ? selectedBet?.data?.section?.map(({ sid }) => {
              const liveBook = Number(
                (selectedBet?.data?.gtype !== "match1"
                  ? selectedBet?.bet?.sid === sid
                    ? (selectedBet?.odds?.otype === "lay" ? -1 : 1) *
                    ((stake * parseFloat(selectedBet?.odds?.odds)) / 100)
                    : (selectedBet?.odds?.otype === "lay" ? 1 : -1) * stake
                  : selectedBet?.bet?.sid === sid
                    ? (selectedBet?.odds?.otype === "lay" ? -1 : 1) *
                    ((parseFloat(selectedBet?.odds?.odds) - 1) * stake)
                    : (selectedBet?.odds?.otype === "lay" ? 1 : -1) * stake
                ).toFixed(2),
              );
              return {
                sid,
                liveBook,
              };
            })
            : [],
        },
      };

      if (["match", "match1"].includes(selectedBet?.data?.gtype)) {
        payload.sections = selectedBet?.data?.section?.map(({ sid, nat }) => ({
          sid,
          nat,
        }));
      }
      const response = await placeBetRequest(payload);
      showToast.success(response?.message);
      fetchBookBet(gameData?.t1?.mid, gameData?.t1?.gmid);
    } catch (error) {
      showToast.error(error?.message);
    }
    setSelectedBet(null);
    setStake(0);
  };

  const handleCasinoBetSubmit = async (profit = 0) => {
    const currentBetAmount = selectedBet?.bet?.stakeMultiple
      ? Number(selectedBet?.bet?.stakeMultiple) * Number(stake || 0)
      : Number(stake || 0);

    const availableBalance = Number(user?.balance || 0);

    if (totalMatchedBetAmount + currentBetAmount > availableBalance) {
      showToast.error("Total bet amount cannot be greater than your available balance.");
      return;
    }
    // Exposure validation
    const exposureLimit = Number(user?.exp_limit || 0);
    const currentExposure = Number(user?.exp_limit || 0);
    const remainingExposure = exposureLimit - currentExposure;

    if (
      currentBetAmount > exposureLimit
    ) {
      showToast.error("Exposure limit exceeded.");
      return;
    }
    try {
      if (gameEtId === "teen62" || selectedBet?.data?.gtype === "teen62") {
        if (selectedBet?.bet) {
          selectedBet.bet.min = 100;
        }
      }
      // const min = gameRecord?.bet_limit?.casino?.min ?? 0;
      // const max = gameRecord?.bet_limit?.casino?.max ?? 0;
      const payload = {
        subType: selectedBet?.bet?.subtype,
        marketId: (gameData ?? gameData?.t1)?.mid,
        sectionId: selectedBet?.bet?.sid,
        subId: selectedBet?.bet?.subId ?? 0,
        uRate:
          selectedBet?.bet?.otype === "lay"
            ? selectedBet?.bet?.l
            : selectedBet?.bet?.b,
        amount: selectedBet?.bet?.stakeMultiple
          ? selectedBet?.bet?.stakeMultiple * stake
          : stake,
        betType: selectedBet?.bet?.otype ?? "back",
        gType: selectedBet?.data?.gtype ?? gameEtId,
        sectionName: selectedBet?.bet?.nat,
        min: selectedBet?.bet?.min,
        max: selectedBet?.bet?.max,
        profit: profit,
        bhav:
          selectedBet?.bet?.otype === "lay"
            ? selectedBet?.bet?.lbhav
            : selectedBet?.bet?.bbhav,
        liveBook: {
          [(gameData ?? gameData?.t1)?.mid]: [],
        },
      };
      if (!!selectedBet?.selected) {
        const selectedVal =
          gameEtId === "kbc"
            ? JSON.stringify(selectedBet?.selected?.value)
            : Array.isArray(selectedBet?.selected?.value)
              ? selectedBet?.selected?.value?.join()
              : selectedBet?.selected?.value;
        payload.selected = selectedVal;
        selectedBet?.selected?.clear();
      }
      if (selectedBet?.bet?.ucard && selectedBet?.bet?.type === "random") {
        payload.ucard = selectedBet?.bet?.ucard;
        payload.type = selectedBet?.bet?.type;
      }
      const response = await casinoBetPlaceRequest(payload);
      showToast.success(response?.message);
      fetchBookBet(gameData?.mid ?? gameData?.t1?.mid ?? gameData?.t1?.oldgmid, gameData?.t1?.gmid);
    } catch (error) {
      showToast.error(error?.message);
    }
    setSelectedBet(null);
    setStake(0);
  };
  const handleRulesClick = async () => {
    try {
      const gtype = gameEtId;

      const rulesRes = await getCasinoRules({ gtype: gtype });

      setRulesModalShow({
        isShow: true,
        record: rulesRes,
      });
    } catch (error) {
      console.error("Failed to fetch rules:", error);
    }
  };
  const bookBetting = useMemo(() => {
    return (bookBet?.bets || []).map((item) => {
      const bettingClass = item?.betType === "lay" ? "lay" : "back";

      const isMogamboOrRace20 = ["mogambo", "race20"].includes(
        item?.gType?.toLowerCase()
      );

      let displayValue;

      if (isMogamboOrRace20) {
        if (Number(item?.bhav) !== 0 && item?.bhav != null) {
          displayValue = item.bhav;
        } else {
          displayValue =
            item?.betType === "lay" ? item?.lsize : item?.bsize;
        }
      } else {
        if (Number(item?.bhav) !== 0 && item?.bhav != null) {
          displayValue = item.bhav;
        } else if (Number(item?.size) !== 0 && item?.size != null) {
          displayValue = item.size;
        } else {
          displayValue =
            item?.betType === "lay" ? item?.lsize : item?.bsize;
        }
      }
      return {
        "Matched Bet": (
          <div className={bettingClass}>
            {item?.sectionName}/{displayValue}
          </div>
        ),
        Odds: <div className={bettingClass}>{item?.uRate}</div>,
        Stake: <div className={bettingClass}>{item?.amount}</div>,
      };
    });
  }, [bookBet?.bets]);
  const isExcludedGame = ["queen", "3cardj", "worli2", "worli"].includes(
    gameEtId,
  );
  useEffect(() => {
    const marketId =
      gameData?.mid ??
      gameData?.t1?.mid ??
      gameData?.t1?.oldgmid;

    if (marketId) {
      fetchBookBet(marketId, gameData?.t1?.gmid);
    }
  }, [gameData]);
  const GameConfig = casinoComponentMap?.[gameEtId];
  const checkResultCard = [
    "roulette12",
    "roulette13",
    "roulette11",
    "ourroullete",
    "cmatch20"
  ].includes(gameEtId);
  const checkResultScoreCard = [
    "cmatch20"
  ].includes(gameEtId);
  const hideLeftSection = ["superover2"].includes(gameEtId);

  const onReconnect = () => {
    setIsInactive(false);
  };

  const onHome = () => {
    navigation("/our-casino");
  };
  const [streamUrl, setStreamUrl] = useState("");
  const [streamLoading, setStreamLoading] = useState(false);

  // const loadCasinoStream = async () => {
  //   try {
  //     setStreamLoading(true);

  //     const res = await getCasinoStream(gameEtId);
  //     if (res?.stream_url) {
  //       setStreamUrl(res.stream_url);
  //     } else {
  //       setStreamUrl("");
  //     }
  //   } catch (err) {
  //     console.error("Stream API Error:", err);
  //     setStreamUrl("");
  //   } finally {
  //     setStreamLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   loadCasinoStream();
  // }, [gameEtId]);

  const fetchCasinoTvData = async () => {
    try {
      setStreamLoading(true);

      const res = await getGraphicIv({
        type: gameEtId,
      });
      setStreamUrl(res?.stream_url || "");
    } catch (error) {
      console.error("Error fetching casino TV data:", error);
      setStreamUrl("");
    } finally {
      setStreamLoading(false);
    }
  };
  useEffect(() => {
    fetchCasinoTvData();
  }, []);
  return (
    <div className="casino-page-box w-100">

      <DisconnectionModal
        onReconnect={onReconnect}
        onHome={onHome}
        isInactive={isInactive}
        setIsInactive={setIsInactive}
        timeout={120000}
      />
      <div className="center-container">
        {
          ["superover", "superover3", "cricketv3"].includes(gameEtId) && (
            <div className="scorecard-iframe-wrapper">
              {scorecardUrl &&
                <iframe
                  key={scorecardUrl}
                  src={scorecardUrl}
                  title="Casino Scorecard"
                  frameBorder="0"
                  loading="lazy"
                  allowFullScreen
                />
              }
            </div>
          )}
        <div className="casino-page-container ball-by-ball">
          {gameEtId === "worli3" ? (
            // ========== onSelectMarket (already almost correct, keep this) ==========
            <Worli3TopMarkets
              markets={Array.isArray(gameData) ? gameData : []}
              selectedMarket={selectedMarket}
              onSelectMarket={(market) => {
                console.log("Selected Market:", market);
                setSelectedMarket(market);
                selectedMarketRef.current = market;
                if (market?.mid) {
                  fetchBookBet(market.mid);
                }
              }}
              onRulesClick={handleRulesClick}
            />
          ) : (
            !isVideoPage && (
              <CasinoHeader
                title={
                  lastResultData?.res1?.cname ?? lastResultData?.g?.cname ?? ""
                }
                onClick={!isExcludedGame ? handleRulesClick : null}
                showRoundId={true}
                roundId={
                  (gameData ?? gameData?.t1)?.mid ??
                  gameData?.t1?.oldgmid ??
                  ""
                }
              />
            )
          )}
          <CasinoTitleHeaderMobile
            activeTab={activeTab}
            placedBetCount={bookBet?.bets?.length ?? 0}
            roundId={`Round ID: ${(gameData ?? gameData?.t1)?.mid ?? gameData?.t1?.oldgmid ?? ""
              }`}
            onTabChange={setActiveTab}
            gameTabLabel={GameConfig?.title || "Game"}
          />
          {/* {gameSportScoreDeltas && (
            <Scorecard scoreboard={gameSportScoreDeltas} />
          )} */}
          {
            <div
              className={
                [
                  "roulette12",
                  "roulette13",
                  "roulette11",
                  "ourroullete",
                ].includes(gameEtId)
                  ? "position-relative roulette-main-page"
                  : ""
              }
            >

              <div
                style={{
                  width: "100%",
                  aspectRatio: "16 / 5",
                  background: "#000",
                  position: "relative",
                }}
              >
                <div className="casino-video-action-buttons">

                  <button
                    type="button"
                    className="casino-video-action-btn casino-video-home-btn"
                    onClick={onHome}
                  >
                    <i className="fas fa-home"></i>
                  </button>

                  {!isExcludedGame && (
                    <button
                      type="button"
                      className="casino-video-action-btn casino-video-info-btn"
                      onClick={handleRulesClick}
                    >
                      <span className="casino-info-inner">
                        <i className="fas fa-info"></i>
                      </span>
                    </button>
                  )}

                </div>

                <div className="casino-video-wrapper">
                  <iframe
                    src={streamUrl}
                    allow="autoplay; fullscreen"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  />

                  <VideoStreaming
                    isTimer={true}
                    roundId={
                      (gameData ?? gameData?.t1)?.mid ??
                      gameData?.t1?.oldgmid ??
                      ""
                    }
                    gameEtId={gameEtId}
                    hideLeftSection={hideLeftSection}
                    resultScore={
                      checkResultCard
                        ? (gameData?.card ?? gameData?.t1?.card)
                        : (gameData?.rdesc ?? gameData?.t1?.rdesc)
                    }
                    cards={
                      (gameData?.card ?? gameData?.t1?.card)?.length > 0
                        ? (gameData?.card ?? gameData?.t1?.card)?.split(/[|,]/)
                        : null
                    }
                    leftCard={
                      gameData?.lcard?.length > 0
                        ? gameData?.lcard?.split(/[|,]/)
                        : null
                    }
                    count={lastResultCount}
                    timerKey={
                      (gameData ?? gameData?.t1)?.mid ??
                      gameData?.t1?.oldgmid ??
                      ""
                    }
                    bookBet={bookBet}
                    isInactive={isInactive}
                    videoTitle={
                      lastResultData?.res1?.cname ??
                      lastResultData?.g?.cname ??
                      ""
                    }
                    cmatch20Result={checkResultScoreCard ? gameDetailPrivate : ""}
                    showVideoHeader={true}
                  />
                </div>
              </div>
              {activeTab === "Game" ? (
                <div className="casino-detail detail-page-container position-relative">
                  {gameEtId && GameConfig ? (
                    <>
                      <GameConfig.component
                        data={gameData}
                        selectedMarket={selectedMarket}
                        cards={
                          (gameData?.card ?? gameData?.t1?.card)?.length > 0
                            ? (gameData?.card ?? gameData?.t1?.card)?.split(/[|,]/)
                            : null
                        }
                        chartData={lastResultData?.g}
                        onSelect={handleBetSelect}
                        selectedBet={selectedBet}
                        stake={stake}
                        lastResultData={lastResultData}
                        bookBet={bookBet}
                        setStake={setStake}
                        gameEtId={gameEtId}
                        {...(GameConfig?.extraProps ?? {})}
                      />
                      {gameData?.remark && gameEtId !== "3cardj" && (
                        <Remark text={gameData.remark} />
                      )}
                      {/* <Title
                        label="Last Result"
                        linkText="View All"
                        linkHref={`/casino-results?type=${gameEtId}`}
                        className="mt-1"
                      /> */}

                      <div className={`d-block d-xl-none  ${gameEtId === "ourroullete" ? "ourroulette-margin" : "mt-2"
                        }`}>

                        {/* {["teen20c"].includes(id) && (
                          <CasinoRules
                            heading="Pair Plus"
                            rules={[
                              {
                                name: "Pair",
                                payout: "1 TO 1 ",
                              },
                              {
                                name: "Flush",
                                payout: "1 TO 4",
                              },
                              {
                                name: "Straight",
                                payout: "1 TO 6",
                              },
                              {
                                name: "Trio",
                                payout: "1 TO 30",
                              },

                              {
                                name: "Straight Flush",
                                payout: "1 TO 40",
                              },
                            ]}
                          />
                        )} */}



                        {[
                          "teen20c",
                          "teen20",
                          "teen20v1",
                          "pteen20",
                          "tteen20",
                          "teen8",
                          "poker",
                          "patti2",
                          "teen20b",
                        ].includes(id) &&
                          casinoRule?.length > 0 && (
                            <>
                              <Title label="Rules" />
                              {casinoRule?.map((item, index) => {
                                return (
                                  <React.Fragment key={index}>
                                    <CommonTable
                                      className="border-some"
                                      title={item?.hed}
                                      columns={["Hand", "Payout"]}
                                      rows={item?.child?.map((val) => {
                                        return {
                                          Payout: val?.resval,
                                          Hand: val?.nat,
                                        };
                                      })}
                                    />
                                  </React.Fragment>
                                );
                              })}
                            </>
                          )}
                        {["ourroullete"].includes(id) && gameData?.sub2 && (
                          <div className={`sidebar-box my-bet-container roulette-rules mt-2 w-50 d-md-none ${gameEtId}`}>
                            {/* <Title label="Rates" /> */}
                            <CommonTable
                              className="border-some roulette-rules"
                              columns={["Single", "Split", "Street", "Corner"]}
                              rows={[gameData?.sub2]}
                            />
                          </div>
                        )}
                        {["superover"].includes(id) && (
                          <>
                            <Title label="ENGLAND vs RSA Inning's Card Rules" className="super-over-title" />
                            <CommonTable
                              className="super-over-rule"
                              columns={["Cards", "Count", "Value"]}
                              rows={[
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/cardA.png"
                                        alt="Card A"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball1.png"
                                      alt="Ball 1"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card2.png"
                                        alt="Card 2"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball2.png"
                                      alt="Ball 2"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card3.png"
                                        alt="Card 3"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball3.png"
                                      alt="Ball 3"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card4.png"
                                        alt="Card 4"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball4.png"
                                      alt="Ball 4"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card6.png"
                                        alt="Card 6"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball6.png"
                                      alt="Ball 6"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card10.png"
                                        alt="Card 10"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball0.png"
                                      alt="Ball 0"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/cardK.png"
                                        alt="Card K"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <>
                                      <span>Wicket</span>
                                      <img
                                        src="/v91/static/front/img/superover/balls/wicket.png"
                                        alt="Wicket"
                                      />
                                    </>
                                  ),
                                },
                              ]}
                            />
                          </>
                        )}
                        {["trap"].includes(id) && (
                          <div className="trap-number-icon d-flex">
                            <img src="/v91/static/front/img/trap13.png" />
                            <img src="/v91/static/front/img/trap14.png" />
                            <img src="/v91/static/front/img/trap15.png" />
                          </div>
                        )}
                        {["dolidana"].includes(id) && (
                          <>
                            <Title label="Rules" />
                            <CommonTable
                              className="doli-dana-rules w-100"
                              columns={["Win", "Loss"]}
                              rows={[
                                {
                                  Win: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice3.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice3.png"
                                        alt
                                      />
                                    </>
                                  ),
                                  Loss: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice1.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice1.png"
                                        alt
                                      />
                                    </>
                                  ),
                                },
                                {
                                  Win: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice5.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice5.png"
                                        alt
                                      />
                                    </>
                                  ),
                                  Loss: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice2.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice2.png"
                                        alt
                                      />
                                    </>
                                  ),
                                },
                                {
                                  Win: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice6.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice6.png"
                                        alt
                                      />
                                    </>
                                  ),
                                  Loss: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice4.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice4.png"
                                        alt
                                      />
                                    </>
                                  ),
                                },
                                {
                                  Win: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice5.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice6.png"
                                        alt
                                      />
                                    </>
                                  ),
                                  Loss: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice1.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice2.png"
                                        alt
                                      />
                                    </>
                                  ),
                                },
                              ]}
                            />
                          </>
                        )}
                      </div>
                      <div className={`d-block d-xl-none mt-2 mobile-last-result ${gameEtId}`}>

                        {gameEtId === "worli3" ? (
                          <CasinoLastResultWorli3
                            results={lastResultData?.res || []}
                            gameEtId={gameEtId}
                          />
                        ) : (
                          lastResultData?.res?.length > 0 && (
                            <CasinoLastResults
                              results={lastResultData.res}
                              gameEtId={gameEtId}
                              displayValue={GameConfig.displayValue}
                              className="mobile-last-result-data"
                              onClick={async (marketId) => {
                                try {
                                  setIsLoading(true);

                                  const response = await lastCasinoResultRequest({
                                    gmid: 0,
                                    mid: marketId,
                                    gtype: gameEtId,
                                    dtype: "cs",
                                  });

                                  let bookBet = null;

                                  if (
                                    [
                                      "superover3",
                                      "superover2",
                                      "superover",
                                      "cricketv3",
                                    ].includes(gameEtId)
                                  ) {
                                    bookBet = await getPlaceBet(marketId);
                                  } else {
                                    bookBet = await getCasinoPlaceBet(
                                      marketId,
                                      gameEtId,
                                      false,
                                      false
                                    );
                                  }

                                  const totalProfit = bookBet?.bets?.reduce(
                                    (sum, bet) => sum + (bet.profit || 0),
                                    0
                                  );

                                  if (response?.t1?.rid) {
                                    setShowBottomResult({
                                      isShow: true,
                                      record: response,
                                      bets: bookBet?.bets,
                                      profit: totalProfit,
                                    });
                                  }
                                } catch (error) {
                                  console.error("Error fetching last result:", error);
                                } finally {
                                  setIsLoading(false);
                                }
                              }}
                            />
                          )
                        )}

                      </div>

                      <div className={`d-block d-xl-none  mt-2`}>
                        {["superover3"].includes(id) && (
                          <>
                            <Title label="ENGLAND vs RSA Inning's Card Rules" className="super-over-title" />
                            <CommonTable
                              className="super-over-rule"
                              columns={["Cards", "Count", "Value"]}
                              rows={[
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/cardA.png"
                                        alt="Card A"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball1.png"
                                      alt="Ball 1"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card2.png"
                                        alt="Card 2"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball2.png"
                                      alt="Ball 2"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card3.png"
                                        alt="Card 3"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball3.png"
                                      alt="Ball 3"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card4.png"
                                        alt="Card 4"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball4.png"
                                      alt="Ball 4"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card6.png"
                                        alt="Card 6"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball6.png"
                                      alt="Ball 6"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card10.png"
                                        alt="Card 10"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball0.png"
                                      alt="Ball 0"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/cardK.png"
                                        alt="Card K"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <>
                                      <span>Wicket</span>
                                      <img
                                        src="/v91/static/front/img/superover/balls/wicket.png"
                                        alt="Wicket"
                                      />
                                    </>
                                  ),
                                },
                              ]}
                            />
                          </>
                        )}
                        {["poker"].includes(id) && (
                          <>
                            <CasinoRules
                              heading="Bonus 1 (2 Cards Bonus)"
                              rules={[
                                {
                                  name: "Pair (2-10)",
                                  payout: "1 TO 3 ",
                                },
                                {
                                  name: "A/Q or A/J Off Suited",
                                  payout: "1 TO 5",
                                },
                                {
                                  name: "Pair (JQK)",
                                  payout: "1 TO 10",
                                },
                                {
                                  name: "A/K Off Suited",
                                  payout: "1 TO 15",
                                },

                                {
                                  name: "A/Q or A/J Suited",
                                  payout: "1 TO 20",
                                },
                                {
                                  name: "A/K Suited",
                                  payout: "1 TO 25",
                                },
                                {
                                  name: "A/A",
                                  payout: "1 TO 30",
                                },
                              ]}
                            />
                            <CasinoRules
                              heading="Bonus 2 (7 Cards Bonus)"
                              rules={[
                                {
                                  name: "Three of a Kind",
                                  payout: "1 TO 3 ",
                                },
                                {
                                  name: "Straight",
                                  payout: "1 TO 4",
                                },
                                {
                                  name: "Flush",
                                  payout: "1 TO 6",
                                },
                                {
                                  name: "Full House",
                                  payout: "1 TO 8",
                                },

                                {
                                  name: "Four of a Kind",
                                  payout: "1 TO 30",
                                },
                                {
                                  name: "Straight Flush",
                                  payout: "1 TO 50",
                                },
                                {
                                  name: "Royal Flush",
                                  payout: "1 TO 100",
                                },
                              ]}
                              showRulesHeading={false}
                            />
                          </>
                        )}
                        {["teen20"].includes(id) && (
                          <CasinoRules
                            heading="Pair Plus"
                            rules={[
                              {
                                name: "Pair",
                                payout: "1 TO 1 ",
                              },
                              {
                                name: "Flush",
                                payout: "1 TO 4",
                              },
                              {
                                name: "Straight",
                                payout: "1 TO 6",
                              },
                              {
                                name: "Trio",
                                payout: "1 TO 30",
                              },

                              {
                                name: "Straight Flush",
                                payout: "1 TO 40",
                              },
                            ]}
                          />
                        )}
                        {["teenmuf"].includes(id) && (
                          <CasinoRules
                            heading="Top 9"
                            rules={[
                              {
                                name: "Card 9",
                                payout: "1 TO 3",
                              },
                              {
                                name: "Card 8",
                                payout: "1 TO 4",
                              },
                              {
                                name: "Card 7",
                                payout: "1 TO 5",
                              },
                              {
                                name: "Card 6",
                                payout: "1 TO 8",
                              },
                              {
                                name: "Card 5",
                                payout: "1 TO 30",
                              },
                            ]}
                          />
                        )}
                        {["patti2"].includes(id) && (
                          <CasinoRules
                            heading="Color Plus Rules"
                            rules={[
                              {
                                name: "Three card Sequence",
                                payout: "1 TO 3",
                              },
                              {
                                name: "Four card color",
                                payout: "1 TO 9",
                              },
                              {
                                name: "Four card Sequence",
                                payout: "1 TO 9",
                              },
                              {
                                name: "Three of a kind",
                                payout: "1 TO 12",
                              },
                              {
                                name: "Three card pure Sequence",
                                payout: "1 TO 15",
                              },
                              {
                                name: "Four card pure Sequence",
                                payout: "1 TO 150",
                              },
                              {
                                name: "Four of a kind",
                                payout: "1 TO 200",
                              },
                            ]}
                          />
                        )}

                        {["teensin"].includes(id) && (
                          <CasinoRules
                            heading="Pair Plus"
                            rules={[
                              {
                                name: "Straight",
                                payout: "1 TO 2 ",
                              },
                              {
                                name: "Flush",
                                payout: "1 TO 5",
                              },
                              {
                                name: "Trio",
                                payout: "1 TO 20",
                              },

                              {
                                name: "Straight Flush",
                                payout: "1 TO 30",
                              },
                            ]}
                          />
                        )}

                        {["teen20b"].includes(id) && (
                          <CasinoRules
                            heading="Pair Plus"
                            rules={[
                              {
                                name: "Pair",
                                payout: "1 TO 1",
                              },
                              {
                                name: "Flush",
                                payout: "1 TO 4",
                              },
                              {
                                name: "Straight",
                                payout: "1 TO 6",
                              },
                              {
                                name: "Trio",
                                payout: "1 TO 30",
                              },
                              {
                                name: "Straight Flush",
                                payout: "1 TO 40",
                              },
                            ]}
                          />
                        )}
                      </div>

                      {/* <div className={`d-block d-md-none ${gameEtId === "ourroullete" ? "mt-5" : "mt-2"} mobile-my-bet`}>
                        {(bookBet?.bets?.length ?? 0) > 0 && (
                          <>
                            <Title
                              label="My Bet"
                              className="mobile-my-bet-title"
                            />

                            {id !== "kbc" && (
                              <div className="pleased-bet-table-wrapper mobile-my-bet-table">
                                <CommonTable
                                  columns={["Matched Bet", "Odds", "Stake"]}
                                  rows={bookBetting ?? []}
                                />
                              </div>
                            )}

                            {id === "kbc" && (
                              <div className="my-bets mobile-my-bets">
                                {bookBet?.bets?.map((item, index) => {
                                  let selected;

                                  try {
                                    selected = item?.selected
                                      ? JSON.parse(item.selected)
                                      : null;
                                  } catch {
                                    selected = item?.selected;
                                  }

                                  return (
                                    <div
                                      className="kbcbtesbox casino-place-bet-row back-border"
                                      key={index}
                                    >
                                      {selected &&
                                        Object.keys(selected)?.length > 0 &&
                                        Object.keys(selected)
                                          ?.filter((key) => key !== "bt")
                                          ?.sort(
                                            (a, b) =>
                                              selected[a]?.sid - selected[b]?.sid
                                          )
                                          ?.map((val, i) => (
                                            <div className="bet-box" key={i}>
                                              <span>
                                                {`[Q${i + 1}] ${selected?.[val]?.nat}`}
                                              </span>
                                            </div>
                                          ))}

                                      {selected && selected?.bt > 0 && (
                                        <div className="text-center">
                                          <div
                                            className={
                                              selected?.bt === 1
                                                ? "fivebtn"
                                                : selected?.bt === 2
                                                  ? "hbtn"
                                                  : "fbtn"
                                            }
                                          >
                                            {kbcLabel[selected?.bt]}
                                          </div>
                                        </div>
                                      )}

                                      <div className="w-100 text-center text-fancy">
                                        <b>{item?.amount}</b>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                          </>
                        )} 

                      </div> */}
                    </>
                  ) : null}
                </div>
              ) : (
                <div className="pleased-bet-table-wrapper">
                  <CommonTable
                    columns={["Matched Bet", "Odds", "Stake"]}
                    rows={bookBetting ?? []}
                  />
                </div>
              )}
            </div>
          }
        </div>
      </div>

      <div className="sidebar right-sidebar casino-right-sidebar">
        {id === "lottcard" ? (
          <>
            {showLottcardSidebar && (
              <div
                className={`lottcard-scroll-sidebar ${showLottcardSidebar ? "show" : ""
                  }`}
              >
                <LottcardSidebar
                  lastResultData={lastResultData}
                  bookBet={bookBet}
                  onResultClick={async (marketId) => {
                    try {
                      setIsLoading(true);

                      const response = await lastCasinoResultRequest({
                        gmid: 0,
                        mid: marketId,
                        gtype: gameEtId,
                        dtype: "cs",
                      });

                      let bookBet = null;

                      if (
                        [
                          "superover3",
                          "superover2",
                          "superover",
                          "cricketv3",
                        ].includes(gameEtId)
                      ) {
                        bookBet = await getPlaceBet(marketId);
                      } else {
                        bookBet = await getCasinoPlaceBet(
                          marketId,
                          gameEtId,
                          false,
                          false
                        );
                      }

                      const totalProfit = bookBet?.bets?.reduce(
                        (sum, bet) => sum + (bet.profit || 0),
                        0
                      );

                      if (response?.t1?.rid) {
                        setShowBottomResult({
                          isShow: true,
                          record: response,
                          bets: bookBet?.bets,
                          profit: totalProfit,
                        });
                      }

                    } catch (error) {
                      console.error(error);
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                />

              </div>
            )}
          </>

        ) : (
          <>
            {gameEtId !== "baccarat" && gameEtId !== "baccarat2" && (
              <StatisticsBox stats={lastResultData?.g} />
            )}

            {isMobileView && gameEtId !== "worli3" && (
              <CommonModal
                show={selectedBet}
                className="rules-model"
                onHide={handleBetReset}
                title="Place Bet"
                // size="lg"
                defaultPadding="p-0"
              >
                <PlaceBetBox
                  selectedBet={selectedBet}
                  stake={stake}
                  setStake={setStake}
                  onSubmit={handleBetSubmit}
                  buttonList={buttonList}
                  buttonListType={"casino"}
                  handleBetReset={handleBetReset}
                  fetchButtonList={fetchButtonList}
                  isCasino={true}
                  setSelectedBet={setSelectedBet}
                  isMobileView={isMobileView}
                  bookBet={bookBet?.spotsData}
                />
              </CommonModal>
            )}
            {["trap"].includes(id) && (
              <div className="trap-number-icon d-flex">
                <img src="/v91/static/front/img/trap13.png" />
                <img src="/v91/static/front/img/trap14.png" />
                <img src="/v91/static/front/img/trap15.png" />
              </div>
            )}
            <>
              {["lottcard"].includes(id) && (
                <div className="lottery-buttons">
                  <button className="btn btn-lottery">Repeat</button>
                  <button className="btn btn-lottery">Clear</button>
                  <button className="btn btn-lottery">Remove</button>
                </div>
              )}
            </>
            <Title
              label="LAST RESULT"
              className="last-result-title"
              linkHref={`/casino-results?type=${gameEtId}`}
            />

            {gameEtId === "worli3" ? (
              <CasinoLastResultWorli3
                results={lastResultData?.res || []}
                gameEtId={gameEtId}
              />
            ) : (
              lastResultData?.res?.length > 0 && (
                <CasinoLastResults
                  results={lastResultData.res}
                  gameEtId={gameEtId}
                  displayValue={GameConfig?.displayValue}
                  onClick={async (marketId) => {
                    try {
                      setIsLoading(true);

                      const response = await lastCasinoResultRequest({
                        gmid: 0,
                        mid: marketId,
                        gtype: gameEtId,
                        dtype: "cs",
                      });

                      let bookBet = null;

                      if (
                        ["superover3", "superover2", "superover", "cricketv3"].includes(
                          gameEtId
                        )
                      ) {
                        bookBet = await getPlaceBet(marketId);
                      } else {
                        bookBet = await getCasinoPlaceBet(
                          marketId,
                          gameEtId,
                          false,
                          false
                        );
                      }

                      const totalProfit = bookBet?.bets?.reduce(
                        (sum, bet) => sum + (bet.profit || 0),
                        0
                      );

                      if (response?.t1?.rid) {
                        setShowBottomResult({
                          isShow: true,
                          record: response,
                          bets: bookBet?.bets,
                          profit: totalProfit,
                        });
                      }
                    } catch (error) {
                      console.error(error);
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                />
              )
            )}

            {!!selectedBet && gameEtId !== "worli3" && (
              <div className="mb-1">
                <Title
                  label="Place Bet"
                  className="mt-0 placebet-title"
                  leftText={`Range: ${formatAmount(
                    selectedBet?.bet?.min,
                  )} - ${formatAmount(selectedBet?.bet?.max)}`}
                />
                <PlaceBetBox
                  selectedBet={selectedBet}
                  stake={stake}
                  setStake={setStake}
                  onSubmit={handleBetSubmit}
                  buttonList={buttonList}
                  buttonListType={"casino"}
                  handleBetReset={handleBetReset}
                  fetchButtonList={fetchButtonList}
                  isCasino={true}
                  setSelectedBet={setSelectedBet}
                  className="casino-place-bet"
                />
              </div>
            )}
            {(bookBet?.bets?.length ?? 0) > 0 && (
              <>
                <Title label="My Bet" className="casino-my-bet" />

                {id !== "kbc" && (
                  <div className="pleased-bet-table-wrapper casino-my-bets">
                    <CommonTable
                      columns={["Matched Bet", "Odds", "Stake"]}
                      rows={bookBetting ?? []}
                      className="casino-my-bets-table"
                    />
                  </div>
                )}
                {id === "kbc" && (
                  <div className="my-bets">
                    {bookBet?.bets?.map((item, index) => {
                      let selected;
                      try {
                        selected = item?.selected ? JSON.parse(item.selected) : null;
                      } catch {
                        selected = item?.selected;
                      }
                      return (
                        <div
                          className="kbcbtesbox casino-place-bet-row back-border"
                          key={index}
                        >
                          {selected &&
                            Object.keys(selected)?.length > 0 &&
                            Object.keys(selected)
                              ?.filter((key) => key !== "bt")
                              ?.sort((a, b) => selected[a]?.sid - selected[b]?.sid)
                              ?.map((val, i) => (
                                <div className="bet-box" key={i}>
                                  <span>{`[Q${i + 1}] ${selected?.[val]?.nat}`}</span>
                                </div>
                              ))}

                          {selected && selected?.bt > 0 && (
                            <div className="text-center">
                              <div
                                className={
                                  selected?.bt === 1
                                    ? "fivebtn"
                                    : selected?.bt === 2
                                      ? "hbtn"
                                      : "fbtn"
                                }
                              >
                                {kbcLabel[selected?.bt]}
                              </div>
                            </div>
                          )}
                          <div className="w-100 text-center text-fancy">
                            <b>{item?.amount}</b>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
            <>
              {[
                "teen20c",
                "teen20",
                "teen20v1",
                "pteen20",
                "tteen20",
                "teen8",
                "poker",
                "patti2",
                "teensin",
                "teen20b",
                "teenmuf",
              ].includes(id) &&
                casinoRule?.length > 0 && (
                  <>
                    <Title label="Rules" />
                    {casinoRule?.map((item, index) => {
                      return (
                        <React.Fragment key={index}>
                          <CommonTable
                            className="border-some"
                            title={item?.hed}
                            columns={["Hand", "Payout"]}
                            rows={item?.child?.map((val) => {
                              return { Payout: val?.resval, Hand: val?.nat };
                            })}
                          />
                        </React.Fragment>
                      );
                    })}
                  </>
                )}
            </>


            {["ourroullete"].includes(id) && gameData?.sub2 && (
              <>
                <Title label="RATES" className="last-result-title" />
                <CommonTable
                  className="border-some roulette-rules"
                  columns={["Single", "Split", "Street", "Corner"]}
                  rows={[gameData?.sub2]}
                />
              </>
            )}
            {["superover"].includes(id) && (
              <>
                <Title label="ENGLAND vs RSA Inning's Card Rules" className="super-over-title" />
                <CommonTable
                  className="super-over-rule"
                  columns={["Cards", "Count", "Value"]}
                  rows={[
                    {
                      Cards: (
                        <>
                          <img
                            src="/v91/static/front/img/superover/cards/cardA.png"
                            alt="Card A"
                          />
                          <span className="ms-2">X</span>
                        </>
                      ),
                      Count: "5",
                      Value: (
                        <img
                          src="/v91/static/front/img/superover/balls/ball1.png"
                          alt="Ball 1"
                        />
                      ),
                    },
                    {
                      Cards: (
                        <>
                          <img
                            src="/v91/static/front/img/superover/cards/card2.png"
                            alt="Card 2"
                          />
                          <span className="ms-2">X</span>
                        </>
                      ),
                      Count: "5",
                      Value: (
                        <img
                          src="/v91/static/front/img/superover/balls/ball2.png"
                          alt="Ball 2"
                        />
                      ),
                    },
                    {
                      Cards: (
                        <>
                          <img
                            src="/v91/static/front/img/superover/cards/card3.png"
                            alt="Card 3"
                          />
                          <span className="ms-2">X</span>
                        </>
                      ),
                      Count: "5",
                      Value: (
                        <img
                          src="/v91/static/front/img/superover/balls/ball3.png"
                          alt="Ball 3"
                        />
                      ),
                    },
                    {
                      Cards: (
                        <>
                          <img
                            src="/v91/static/front/img/superover/cards/card4.png"
                            alt="Card 4"
                          />
                          <span className="ms-2">X</span>
                        </>
                      ),
                      Count: "5",
                      Value: (
                        <img
                          src="/v91/static/front/img/superover/balls/ball4.png"
                          alt="Ball 4"
                        />
                      ),
                    },
                    {
                      Cards: (
                        <>
                          <img
                            src="/v91/static/front/img/superover/cards/card6.png"
                            alt="Card 6"
                          />
                          <span className="ms-2">X</span>
                        </>
                      ),
                      Count: "5",
                      Value: (
                        <img
                          src="/v91/static/front/img/superover/balls/ball6.png"
                          alt="Ball 6"
                        />
                      ),
                    },
                    {
                      Cards: (
                        <>
                          <img
                            src="/v91/static/front/img/superover/cards/card10.png"
                            alt="Card 10"
                          />
                          <span className="ms-2">X</span>
                        </>
                      ),
                      Count: "5",
                      Value: (
                        <img
                          src="/v91/static/front/img/superover/balls/ball0.png"
                          alt="Ball 0"
                        />
                      ),
                    },
                    {
                      Cards: (
                        <>
                          <img
                            src="/v91/static/front/img/superover/cards/cardK.png"
                            alt="Card K"
                          />
                          <span className="ms-2">X</span>
                        </>
                      ),
                      Count: "5",
                      Value: (
                        <>
                          <span>Wicket</span>
                          <img
                            src="/v91/static/front/img/superover/balls/wicket.png"
                            alt="Wicket"
                          />
                        </>
                      ),
                    },
                  ]}
                />
              </>
            )}
            {["dolidana"].includes(id) && (
              <div className="dolidana-rules-section">
                <Title label="RULES" className="rules-title" />

                <CommonTable
                  className="doli-dana-rules w-100"
                  columns={["Win", "Loss"]}
                  rows={[
                    {
                      Win: (
                        <div className="dolidana-dice-group">
                          <img src="/v91/static/front/img/dice3.png" alt="" />
                          <img src="/v91/static/front/img/dice3.png" alt="" />
                        </div>
                      ),
                      Loss: (
                        <div className="dolidana-dice-group">
                          <img src="/v91/static/front/img/dice1.png" alt="" />
                          <img src="/v91/static/front/img/dice1.png" alt="" />
                        </div>
                      ),
                    },
                    {
                      Win: (
                        <div className="dolidana-dice-group">
                          <img src="/v91/static/front/img/dice5.png" alt="" />
                          <img src="/v91/static/front/img/dice5.png" alt="" />
                        </div>
                      ),
                      Loss: (
                        <div className="dolidana-dice-group">
                          <img src="/v91/static/front/img/dice2.png" alt="" />
                          <img src="/v91/static/front/img/dice2.png" alt="" />
                        </div>
                      ),
                    },
                    {
                      Win: (
                        <div className="dolidana-dice-group">
                          <img src="/v91/static/front/img/dice6.png" alt="" />
                          <img src="/v91/static/front/img/dice6.png" alt="" />
                        </div>
                      ),
                      Loss: (
                        <div className="dolidana-dice-group">
                          <img src="/v91/static/front/img/dice4.png" alt="" />
                          <img src="/v91/static/front/img/dice4.png" alt="" />
                        </div>
                      ),
                    },
                    {
                      Win: (
                        <div className="dolidana-dice-group">
                          <img src="/v91/static/front/img/dice5.png" alt="" />
                          <img src="/v91/static/front/img/dice6.png" alt="" />
                        </div>
                      ),
                      Loss: (
                        <div className="dolidana-dice-group">
                          <img src="/v91/static/front/img/dice1.png" alt="" />
                          <img src="/v91/static/front/img/dice2.png" alt="" />
                        </div>
                      ),
                    },
                  ]}
                />
              </div>
            )}
            {["patti2"].includes(id) && (
              <CasinoRules
                heading="Color Plus Rules"
                rules={[
                  {
                    name: "Three card Sequence",
                    payout: "1 TO 3",
                  },
                  {
                    name: "Four card color",
                    payout: "1 TO 9",
                  },
                  {
                    name: "Four card Sequence",
                    payout: "1 TO 9",
                  },
                  {
                    name: "Three of a kind",
                    payout: "1 TO 12",
                  },
                  {
                    name: "Three card pure Sequence",
                    payout: "1 TO 15",
                  },
                  {
                    name: "Four card pure Sequence",
                    payout: "1 TO 150",
                  },
                  {
                    name: "Four of a kind",
                    payout: "1 TO 200",
                  },
                ]}
              />
            )}
            {["teenmuf"].includes(id) && (
              <CasinoRules
                heading="Top 9"
                rules={[
                  {
                    name: "Card 9",
                    payout: "1 TO 3",
                  },
                  {
                    name: "Card 8",
                    payout: "1 TO 4",
                  },
                  {
                    name: "Card 7",
                    payout: "1 TO 5",
                  },
                  {
                    name: "Card 6",
                    payout: "1 TO 8",
                  },
                  {
                    name: "Card 5",
                    payout: "1 TO 30",
                  },
                ]}
              />
            )}
            {["teen20b"].includes(id) && (
              <CasinoRules
                heading="Pair Plus"
                rules={[
                  {
                    name: "Pair",
                    payout: "1 TO 1",
                  },
                  {
                    name: "Flush",
                    payout: "1 TO 4",
                  },
                  {
                    name: "Straight",
                    payout: "1 TO 6",
                  },
                  {
                    name: "Trio",
                    payout: "1 TO 30",
                  },
                  {
                    name: "Straight Flush",
                    payout: "1 TO 40",
                  },
                ]}
              />
            )}
            {["teensin"].includes(id) && (
              <CasinoRules
                heading="Pair Plus"
                rules={[
                  {
                    name: "Straight",
                    payout: "1 TO 2 ",
                  },
                  {
                    name: "Flush",
                    payout: "1 TO 5",
                  },
                  {
                    name: "Trio",
                    payout: "1 TO 20",
                  },

                  {
                    name: "Straight Flush",
                    payout: "1 TO 30",
                  },
                ]}
              />
            )}
            {["teen20"].includes(id) && (
              <CasinoRules
                heading="Pair Plus"
                rules={[
                  {
                    name: "Pair",
                    payout: "1 TO 1 ",
                  },
                  {
                    name: "Flush",
                    payout: "1 TO 4",
                  },
                  {
                    name: "Straight",
                    payout: "1 TO 6",
                  },
                  {
                    name: "Trio",
                    payout: "1 TO 30",
                  },

                  {
                    name: "Straight Flush",
                    payout: "1 TO 40",
                  },
                ]}
              />
            )}
            {["teen20c"].includes(id) && (
              <CasinoRules
                heading="Pair Plus"
                rules={[
                  {
                    name: "Pair",
                    payout: "1 TO 1 ",
                  },
                  {
                    name: "Flush",
                    payout: "1 TO 4",
                  },
                  {
                    name: "Straight",
                    payout: "1 TO 6",
                  },
                  {
                    name: "Trio",
                    payout: "1 TO 30",
                  },

                  {
                    name: "Straight Flush",
                    payout: "1 TO 40",
                  },
                ]}
              />
            )}
            {["poker"].includes(id) && (
              <>
                <CasinoRules
                  heading="Bonus 1 (2 Cards Bonus)"
                  rules={[
                    {
                      name: "Pair (2-10)",
                      payout: "1 TO 3 ",
                    },
                    {
                      name: "A/Q or A/J Off Suited",
                      payout: "1 TO 5",
                    },
                    {
                      name: "Pair (JQK)",
                      payout: "1 TO 10",
                    },
                    {
                      name: "A/K Off Suited",
                      payout: "1 TO 15",
                    },

                    {
                      name: "A/Q or A/J Suited",
                      payout: "1 TO 20",
                    },
                    {
                      name: "A/K Suited",
                      payout: "1 TO 25",
                    },
                    {
                      name: "A/A",
                      payout: "1 TO 30",
                    },
                  ]}
                />
                <CasinoRules
                  heading="Bonus 2 (7 Cards Bonus)"
                  rules={[
                    {
                      name: "Three of a Kind",
                      payout: "1 TO 3 ",
                    },
                    {
                      name: "Straight",
                      payout: "1 TO 4",
                    },
                    {
                      name: "Flush",
                      payout: "1 TO 6",
                    },
                    {
                      name: "Full House",
                      payout: "1 TO 8",
                    },

                    {
                      name: "Four of a Kind",
                      payout: "1 TO 30",
                    },
                    {
                      name: "Straight Flush",
                      payout: "1 TO 50",
                    },
                    {
                      name: "Royal Flush",
                      payout: "1 TO 100",
                    },
                  ]}
                  showRulesHeading={false}
                />
              </>
            )}

          </>
        )
        }
      </div>


      {bookBetting.length > 0 && (
        <button
          type="button"
          className="floating-my-bets-btn"
          onClick={() => setShowMyBetsModal(true)}
          aria-label={`Open My Bets, ${bookBetting.length} bets`}
        >
          <span>{bookBetting.length}</span>
        </button>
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
          <MyBetsModalContent rows={bookBetting ?? []} isCasino />
        </CommonModal>
      )}


      <RulesModal
        show={rulesModalShow?.isShow}
        record={rulesModalShow?.record}
        onHide={() => setRulesModalShow({ isShow: false, record: null })}
        title={`${lastResultData?.res1?.cname ?? lastResultData?.g?.cname ?? ""} Rules`}
      />
      {showBottomResult?.isShow && (
        <CasinoBottomResult
          show={showBottomResult?.isShow}
          record={showBottomResult?.record}
          onHide={() => setShowBottomResult({ isShow: false, record: null })}
          gameEtId={gameEtId}
          bets={showBottomResult?.bets}
          profit={showBottomResult?.profit}
        />
      )}
    </div>
  );
};

export default CasinoPage;
