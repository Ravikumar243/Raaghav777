import React, { useEffect, useMemo, useState } from "react";
import "./SportsTabs.css";
import Tabs from "./Tabs";
import { Link } from "react-router-dom";
import GameIcon from "./GameIcon";
import OddEvenBlock from "./OddEvenBlock";
import CasinoListItem from "./CasinoListItem";
import {
  getActiveGames,
  getAllMatch,
  getCasinoDataList,
  // getFeaturedGames,
  // getSoftapiBrands,
  getSoftapiGames,
  getSoftapiGamesUrl,
} from "@/services/dashboard";
import { getTabList } from "@/services/layout";
import { showToast } from "@/libs/toast-utilis";
import BetTable from "./BetTable";
import moment from "moment";
import { useUser } from "@/Context/UserProvider";
import { getLocalStorage } from "@/libs/utils";
import { useSportSelection } from "@/Context/SportSelectionContext";
// const STORAGE_URL = import.meta.env.VITE_API_STORAGE;


const STORAGE_URL = "https://sportexchange.online/sport/";
// const STORAGE_URL = `${window.location.origin}/sport/`;

const SportsTabs = ({ id, }) => {
  const {
    activeTab,
    setActiveTab,
    activeEtid,
    setActiveEtid,
  } = useSportSelection();
  const { user, sport, casino } = useUser();
  const showSport = sport !== false;
  const showCasino = casino !== false;
  // const [activeTab, setActiveTab] = useState("Cricket");
  const [tabList, setTabList] = useState(null);
  const [activeGame, setActiveGame] = useState([]);
  const [casinoData, setCasinoData] = useState([]);
  const [selectedEId, setSelectedEId] = useState(id ?? 4);
  const [loading, setLoading] = useState(false);
  const [selectedBrandId, setSelectedBrandId] = useState(null);
  const [brandsList, setBrandsList] = useState([]);
  const [brandGames, setBrandGames] = useState([]);
  const [featuredGames, setFeaturedGames] = useState([])

  const fetchTableList = async (etid = 4, showLoading = false) => {
    try {
      if (showLoading) setLoading(true);
      const auth = getLocalStorage();
      const user = auth?.user;
      const payload = {
        etid: etid,
        type: "all",
      };
      if (user?.parent) {
        payload.parent = user.parent;
      }
      const data = await getActiveGames(payload);
      const record =
        data &&
        Object.values(data)
          ?.flat()
          .sort((a, b) => {
            if (a.iplay && !b.iplay) return -1;
            if (!a.iplay && b.iplay) return 1;

            return new Date(a.stime) - new Date(b.stime);
          });


      setActiveGame(record);


      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Error fetching table data:", error);
    }
  };

  const fetchCasinoData = async () => {
    try {
      if (!id && id !== "other") {
        const data = getLocalStorage();
        const user = data?.user;

        const param = {
          gmid: 35,
          ismob: 1,
        };

        if (user?.parent) {
          param.parent = user.parent;
        }

        const promises = [];
        let tabPromiseIdx = -1;
        let casinoPromiseIdx = -1;

        if (!tabList) {
          promises.push(getTabList());
          tabPromiseIdx = promises.length - 1;
        }

        promises.push(getCasinoDataList(param));
        casinoPromiseIdx = promises.length - 1;

        const results = await Promise.all(promises);

        if (tabPromiseIdx !== -1) {
          // const getTabData = results[tabPromiseIdx];
          // setTabList(getTabData);
          // setActiveTab(getTabData?.[0]?.ename || "Cricket");
          const getTabData = results[tabPromiseIdx];
          const allowedTabs = [
            "Cricket",
            "Football",
            "Tennis",
            "Table Tennis",
            "Horse Racing",
            "Greyhound Racing",
            "Politics",
            "Basketball",
            "Wrestling",
            "Volleyball",
            "Futsal",
            "E Games",
            "Trotting",
            "Speedway",

          ];
          const filteredTabs = getTabData
            // .filter((item) => allowedTabs.includes(item.ename))
            .sort((a, b) => {
              if (a.ename === "Cricket") return -1;
              if (b.ename === "Cricket") return 1;
              return 0;
            });

          setTabList(filteredTabs);
          setActiveTab(filteredTabs[0]?.ename || "Cricket");
        }

        if (casinoPromiseIdx !== -1) {
          const casino = results[casinoPromiseIdx];
          setCasinoData(casino?.t1);
        }
      }
    } catch (error) {
      console.error("Error fetching casino data:", error);
    }
  };

  // useEffect(() => {
  //   if (id && id !== "other") {
  //     fetchTableList(id, true);
  //   }
  // }, [id]);

  useEffect(() => {
    if (!selectedEId || selectedEId === "other") return;

    let isMounted = true;
    let timeout;

    const fetchLoop = async (showLoading) => {
      await fetchTableList(selectedEId, showLoading);
      if (isMounted) {
        timeout = setTimeout(() => {
          fetchLoop(false);
        }, 30000);
      }
    };

    fetchLoop(true);

    return () => {
      isMounted = false;
      clearTimeout(timeout);
    };
  }, [selectedEId]);

  useEffect(() => {
    let isMounted = true;
    let timeout;

    const runFetch = async () => {
      if (id !== "other") {
        await fetchCasinoData();
      }
      if (isMounted) {
        timeout = setTimeout(runFetch, 30000);
      }
    };

    runFetch();

    return () => {
      isMounted = false;
      clearTimeout(timeout);
    };
  }, [id]);

  // useEffect(() => {
  //   if (id === "other") {
  //     const fetchBrands = async () => {
  //       try {
  //         setLoading(true);
  //         const res = await getSoftapiBrands();
  //         const brands = res?.data || [];
  //         const mapped = brands.map((b) => ({
  //           ename: b.brandTitle,
  //           eid: b._id,
  //           tab: true,
  //         }));
  //         setBrandsList(mapped);
  //         if (mapped.length > 0) {
  //           setActiveTab(mapped[0].ename);
  //           setSelectedBrandId(mapped[0].eid);
  //         } else {
  //           setLoading(false);
  //         }
  //       } catch (error) {
  //         setLoading(false);
  //         console.error("Error fetching brands:", error);
  //       }
  //     };
  //     fetchBrands();
  //   }
  // }, [id]);



  // Fetch games when selectedBrandId changes
  useEffect(() => {
    if ((id === "other") && selectedBrandId) {
      const fetchGames = async () => {
        try {
          setLoading(true);
          const res = await getSoftapiGames(selectedBrandId);
          setBrandGames(res?.data?.games || []);
          setLoading(false);
        } catch (error) {
          setLoading(false);
          console.error("Error fetching brand games:", error);
        }
      };
      fetchGames();
    }
  }, [id, selectedBrandId]);

  // const handleTabChange = (label, index, etid) => {
  //   setActiveTab(label);

  //   if (id === "other") {
  //     setSelectedBrandId(etid);
  //   } else {
  //     setSelectedEId((prev) => (prev === etid ? prev : etid));
  //   }
  // };

  const handleTabChange = (label, index, etid) => {
    setActiveTab(label);

    if (label === "Virtual Cricket") {
      // Virtual Cricket uses Cricket API
      const cricketTab = tabList?.find(
        (tab) => tab?.ename?.toLowerCase() === "cricket"
      );

      const cricketEid = cricketTab?.eid || 4;

      setActiveEtid(cricketEid);
      setSelectedEId((prev) =>
        prev === cricketEid ? prev : cricketEid
      );

      return;
    }

    setActiveEtid(etid);

    if (id === "other") {
      setSelectedBrandId(etid);
    } else {
      setSelectedEId((prev) =>
        prev === etid ? prev : etid
      );
    }
  };

  useEffect(() => {
    if (id && id !== "other") {
      setSelectedEId(id);
    }
  }, [id]);

  const columns = ["Game", "1", "X", "2"];
  const rows = useMemo(() => {
    const staticGame = {
      Game: (
        <div className="d-flex justify-content-space-between w-100">
          <div className="live-game-label">
            Live
          </div>
          <Link to="/casino/superover2" className="w-100 table-text-details">
            Super Over 2
          </Link>
          <GameIcon active={true} tv={true} f={true} />
        </div>
      ),

      1: <OddEvenBlock oddValue="—" evenValue="—" lock={true} />,
      X: <OddEvenBlock oddValue="—" evenValue="—" />,
      2: <OddEvenBlock oddValue="—" evenValue="—" lock={true} />,
    };

    const staticFootballGame = {
      Game: (
        <div className="d-flex justify-content-space-between w-100">
          <Link to="/casino/goal" className="w-100 table-text-details">
            Goal
          </Link>
          <GameIcon active={true} tv={true} f={true} />
        </div>
      ),

      1: <OddEvenBlock oddValue="—" evenValue="—" lock={true} />,
      X: <OddEvenBlock oddValue="—" evenValue="—" />,
      2: <OddEvenBlock oddValue="—" evenValue="—" lock={true} />,
    };

    const filteredGames = activeGame?.filter((item) => {
      const competitionName = item?.cname?.toLowerCase() || "";

      // Virtual Cricket tab
      if (activeTab === "Virtual Cricket") {
        return competitionName.includes("virtual cricket league");
      }

      // Normal Cricket tab
      if (activeTab === "Cricket") {
        return !competitionName.includes("virtual cricket league");
      }

      return true;
    });

    const activeGameRow =
      filteredGames?.map((item) => {
        const sectionOne = item?.section?.find((s) => s?.sno === 1);
        const secondTwo = item?.section?.find((s) => s?.sno === 2);
        const secondTree = item?.section?.find((s) => s?.sno === 3);
        const isLive = item?.iplay === true || item?.iplay === 1;

        const gameDate = moment(
          item?.stime,
          "M/D/YYYY hh:mm:ss A"
        );

        const formattedDate = gameDate.isSame(moment(), "day")
          ? "Today"
          : gameDate.format("DD MMM");

        const formattedTime = gameDate.format("HH:mm");
        return {
          Game: (
            <div className={`game-cell-wrapper ${isLive ? "live-game" : ""}`}>

              {isLive ? (
                <div className="live-game-label">
                  Live
                </div>
              ) : (
                <div className="game-date-time">
                  <div className="game-date">
                    {formattedDate}
                  </div>

                  <div className="game-time">
                    {formattedTime}
                  </div>
                </div>
              )}


              <div className="game-name-box">
                <Link
                  to={`/${item?.iscc === 0
                    ? "game-details"
                    : item?.iscc === 1
                      ? "cricketv"
                      : "virtual-cricket"
                    }/${item?.etid}/${item?.gmid}`}
                  state={{
                    tv: item?.tv,
                  }}
                  className="table-text-details bet-nation-name-text game-name"
                >
                  <span className="responsive-bold">
                    {item?.ename}
                  </span>
                  <span className="responsive-bold responsive-bold-text">
                    {"("} {item?.cname} {")"}
                  </span>
                </Link>
              </div>

              {/* ICONS */}
              <GameIcon
                active={item?.iplay}
                tv={item?.tv}
                f={item?.f}
                bm={item?.bm}
                poker={item?.iscc === 1}
                game={item?.iscc === 2}
              />

            </div>
          ),

          1: (
            <OddEvenBlock
              oddValue={
                sectionOne?.odds?.[0]?.odds > 0
                  ? sectionOne?.odds?.[0]?.odds
                  : "—"
              }
              evenValue={
                sectionOne?.odds?.[1]?.odds > 0
                  ? sectionOne?.odds?.[1]?.odds
                  : "—"
              }
              lock={sectionOne?.gstatus === "SUSPENDED"}
            />
          ),
          X: (
            <OddEvenBlock
              oddValue={
                secondTwo?.odds?.[0]?.odds > 0
                  ? secondTwo?.odds?.[0]?.odds
                  : "—"
              }
              evenValue={
                secondTwo?.odds?.[1]?.odds > 0
                  ? secondTwo?.odds?.[1]?.odds
                  : "—"
              }
              hideLock={true}
              lock={secondTree?.gstatus === "SUSPENDED"}
            />
          ),
          2: (
            <OddEvenBlock
              oddValue={
                secondTree?.odds?.[0]?.odds > 0
                  ? secondTree?.odds?.[0]?.odds
                  : "—"
              }
              evenValue={
                secondTree?.odds?.[1]?.odds > 0
                  ? secondTree?.odds?.[1]?.odds
                  : "—"
              }
              lock={secondTree?.gstatus === "SUSPENDED"}
            />
          ),
        };
      }) ?? [];
    if (activeTab === "Cricket" || id === "4") {
      return [staticGame, ...activeGameRow];
    }

    if (activeTab === "Virtual Cricket") {
      return activeGameRow;
    }

    if (activeTab === "Football" || id === "1") {
      return [staticFootballGame, ...activeGameRow];
    }

    return activeGameRow;
  }, [activeGame, activeTab]);

  return (
    <>
      {showSport && id !== "other" && (
        <Tabs
          tabs={tabList}
          activeTab={activeTab}
          onTabClick={handleTabChange}
          className="sports-tab"
        />
      )}

      {id === "other" ? (
        showCasino && (
          <div className="home-page-casino-list mt-2">
            {loading ? (
              <div className="text-center w-100 py-5">
                <div className="spinner-border text-primary" role="status" />
              </div>
            ) : brandGames?.length > 0 ? (
              <div className="casino-list">
                {brandGames.map((game, index) => (
                  <CasinoListItem
                    key={index}
                    name={game?.gname}
                    image={
                      game?.imgUrl
                        ? `${STORAGE_URL}${game?.imgUrl}`
                        : `/casino-icons/lc/${game?.imgpath}`
                    }
                    link={`/casino/${game?.gmid}`}
                    isLock={!user?.role?.length > 0}
                    errorMessage="Please login to access!"
                  />
                ))}
              </div>
            ) : (
              <div className="text-center w-100 py-5 text-white">
                No games found
              </div>
            )}
          </div>
        )
      ) : (
        <>
          {showSport && (
            <div className="tab-content-section">
              <BetTable
                columns={columns}
                rows={rows}
                loading={loading}
                activeTab={activeTab}
              />
            </div>
          )}

          {/* {showCasino && (
            <div className="home-page-casino-list">
              <div className="casino-list mt-2">
                {casinoData?.length > 0 &&
                  casinoData.map((game, index) => (
                    <CasinoListItem
                      key={index}
                      name={game?.gname}
                      image={
                        game?.imgUrl
                          ? `${STORAGE_URL}${game?.imgUrl}`
                          : `/casino-icons/lc/${game?.imgpath}`
                      }
                      link={`/casino/${game?.gmid}`}
                      isLock={!user?.role?.length > 0}
                      errorMessage="Please login to access!"
                    />
                  ))}
              </div>
            </div>
          )} */}
        </>
      )}
    </>
  );
};

export default SportsTabs;