"use client";

import React, { useEffect, useRef, useState } from "react";

import { getCasinoDataList, getSettingsGameList } from "@/services/dashboard";
import { getLatestEventList } from "@/services/layout";

import {
    getLocalStorage,
    LOCALSTORAGE_KEY,
    updateLocalStorage,
} from "@/libs/utils";

import { useUser } from "@/Context/UserProvider";
import { useDomainConfig } from "@/Context/DomainProvider";

import {
    demoLogin,
} from "@/services/layout";

import {
    encryptPayload,
} from "@/libs/crypto";

import CommonModal from "@/components/CommonModal";
import LoginForm from "@/pages/login/LoginForm";

import CasinoListItem from "@/components/CasinoListItem";
import { CASINO_GAME_IMAGES } from "../our-casino/casinoGames";

import Footer from "@/components/Footer";

import { FaCog, FaMoon, FaSun } from "react-icons/fa";

import { changeTheme } from "@/libs/theme";

import "./PublicCasinoHome.css";
import { useNavigate } from "react-router-dom";

const banners = [
    "/admin/admin/banners/banner1.jpg",
    "/admin/admin/banners/banner2.jpg",
    "/admin/admin/banners/banner3.jpg",
    "/admin/admin/banners/banner4.jpg",
    "/admin/admin/banners/banner5.jpg",
    "/admin/admin/banners/banner6.jpg",
    "/admin/admin/banners/banner7.jpg",
    "/admin/admin/banners/banner8.jpg",
    "/admin/admin/banners/banner9.jpg",
];

const PublicCasinoHome = () => {
    const {
        user,
        fetchUser,
        updateAuth,
    } = useUser();

    const config = useDomainConfig();

    const IMG_URL = (import.meta.env.VITE_STORAGE_URL || "").replace(
        /\/+$/,
        ""
    );

    const logoUrl = config?.logo
        ? `${IMG_URL}/${String(config.logo).replace(/^\/+/, "")}`
        : "";

    const [casinoList, setCasinoList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);
    const [bannerIndex, setBannerIndex] = useState(0);
    const [latestEvents, setLatestEvents] = useState([]);

    const [trendingGames, setTrendingGames] = useState([]);
    const [trendingLoading, setTrendingLoading] = useState(false);

    const trendingSliderRef = useRef(null);


    const [showSettings, setShowSettings] = useState(false);
    const [theme, setTheme] = useState("dark");

    const navigate = useNavigate();


    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "dark";

        setTheme(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
    }, []);


    useEffect(() => {
        const fetchTrendingGames = async () => {
            try {
                setTrendingLoading(true);

                const response = await getSettingsGameList();


                const games =
                    response?.data?.data ||
                    response?.data?.games ||
                    response?.data ||
                    [];

                setTrendingGames(Array.isArray(games) ? games.slice(0, 50) : []);
            } catch (error) {
                console.error("Trending Games API Error:", error);
                setTrendingGames([]);
            } finally {
                setTrendingLoading(false);
            }
        };

        fetchTrendingGames();
    }, []);

    // AUTO SLIDE TRENDING GAMES
    useEffect(() => {
        if (trendingGames.length <= 1) return;

        const interval = setInterval(() => {
            const slider = trendingSliderRef.current;

            if (!slider) return;

            const maxScroll = slider.scrollWidth - slider.clientWidth;

            // Return to the beginning when the slider reaches the end
            if (slider.scrollLeft >= maxScroll - 5) {
                slider.scrollTo({
                    left: 0,
                    behavior: "smooth",
                });
            } else {
                slider.scrollBy({
                    left: slider.clientWidth,
                    behavior: "smooth",
                });
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [trendingGames]);


    const scrollTrending = (direction) => {
        if (trendingSliderRef.current) {
            const slider = trendingSliderRef.current;

            slider.scrollBy({
                left: direction === "next"
                    ? slider.clientWidth
                    : -slider.clientWidth,
                behavior: "smooth",
            });
        }
    };

    const handleTrendingGameClick = (game) => {
        if (!user?.isLogin) {
            setLoginOpen(true);
            return;
        }

        // navigate(`/casino/${game?.game_identifier}`);
    };

    const getTrendingImage = (game) => {
        const image =
            game?.imgUrl ||
            game?.imageUrl ||
            game?.image ||
            game?.imgpath ||
            game?.game_image

        if (!image) return "/casino-icons/default.jpg";

        if (/^https?:\/\//i.test(image)) {
            return image;
        }

        return `${IMG_URL}/${String(image).replace(/^\/+/, "")}`;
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

                localStorage.setItem(
                    LOCALSTORAGE_KEY,
                    encryptToken
                );

                fetchUser();
                updateAuth(true);

                await window.location.assign("/sports");
            }
        } catch (error) {
            console.error("Demo Login Error:", error);
        }
    };

    useEffect(() => {
        const fetchCasinoGames = async () => {
            try {
                setLoading(true);

                const record = getLocalStorage();
                const localUser = record?.user;

                const payload = {
                    gmid: 35,
                    ismob: 1,
                };

                if (localUser?.parent) {
                    payload.parent = localUser.parent;
                }

                const response = await getCasinoDataList(payload);


                setCasinoList(response?.t1 || []);
            } catch (error) {
                console.error("Casino API Error:", error);
                setCasinoList([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCasinoGames();
    }, []);


    useEffect(() => {
        const interval = setInterval(() => {
            setBannerIndex((prev) => (prev + 1) % banners.length);
        }, 7000);

        return () => clearInterval(interval);
    }, []);


    // =========================
    // FETCH LATEST EVENTS
    // =========================
    useEffect(() => {
        const fetchLatestEvents = async () => {
            try {

                const response = await getLatestEventList();
                setLatestEvents(Array.isArray(response) ? response : []);

            } catch (error) {
                console.error("Latest Event API Error:", error);
                setLatestEvents([]);
            }
        };

        fetchLatestEvents();
    }, []);
    const getSportIconClass = (sportId) => {
        return `d-icon mr-2 icon-${sportId}`;
    };
    // =========================
    // GAME CLICK
    // =========================
    const handleGameClick = (game) => {
        if (!user?.isLogin) {
            setLoginOpen(true);
            return;
        }

        // Logged in user ke liye actual game route
        window.location.href = `/casino/${game?.gmid}`;
    };


    const goal2Game = {
        gmid: "goal",
        gname: "GOAL",
        imgpath: "goal.jpg",
    };

    const latestCasinoGames = [
        goal2Game,
        ...casinoList.slice(0, 5),
    ];
    const getTwoDaysAgo = () => {
        const date = new Date();

        date.setDate(date.getDate() - 2);

        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    };

    const twoDaysAgo = getTwoDaysAgo();
    const winners = [
        {
            name: "ha****",
            time: `${twoDaysAgo} 23:33`,
            amount: "55,57,386",
        },
        {
            name: "50****",
            time: `${twoDaysAgo} 10:34`,
            amount: "45,46,676",
        },
        {
            name: "NA****",
            time: `${twoDaysAgo} 10:31`,
            amount: "45,00,000",
        },
        {
            name: "DI****",
            time: `${twoDaysAgo} 08:20`,
            amount: "42,15,500",
        },
        {
            name: "00****",
            time: `${twoDaysAgo} 09:41`,
            amount: "31,23,826",
        },
        {
            name: "18****",
            time: `${twoDaysAgo} 03:00`,
            amount: "31,21,020",
        },
        {
            name: "ms****",
            time: `${twoDaysAgo} 22:15`,
            amount: "28,50,000",
        },
        {
            name: "KP****",
            time: `${twoDaysAgo} 20:10`,
            amount: "25,75,500",
        },
        {
            name: "AB****",
            time: `${twoDaysAgo} 18:45`,
            amount: "22,40,000",
        },
        {
            name: "RK****",
            time: `${twoDaysAgo} 17:30`,
            amount: "20,10,500",
        },
    ];
    return (
        <>
            <div className="public-casino-page">

                <div className="public-scroll-content">


                    <header className="public-header">

                        {/* LOGO */}
                        <div className="public-logo-section">
                            {logoUrl && (
                                <img
                                    src={logoUrl}
                                    alt="AllPanel777"
                                    className="public-logo"
                                />
                            )}
                        </div>


                        {/* RIGHT HEADER ACTIONS */}
                        <div className="public-header-actions">

                            {/* SETTINGS */}
                            <div className="public-settings">

                                <button
                                    type="button"
                                    className="public-settings-btn"
                                    onClick={() => setShowSettings((prev) => !prev)}
                                    aria-label="Settings"
                                >
                                    <FaCog />
                                </button>

                                <div
                                    className={`public-settings-panel ${showSettings ? "open" : ""
                                        }`}
                                >
                                    <div className="public-settings-title">
                                        Theme
                                    </div>

                                    <div className="public-theme-switch">

                                        <div
                                            className={`public-theme-item ${theme === "dark" ? "active" : ""
                                                }`}
                                            onClick={() => changeTheme("dark", setTheme)}
                                        >
                                            <span>Dark</span>
                                            <FaMoon />
                                        </div>

                                        <div
                                            className={`public-theme-item ${theme === "light" ? "active" : ""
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


                            {/* LOGIN */}
                            <button
                                type="button"
                                className="public-login-btn"
                                onClick={() => setLoginOpen(true)}
                            >
                                Login
                            </button>


                            {/* DEMO */}
                            <button
                                type="button"
                                className="public-demo-btn"
                                onClick={createDemoUser}
                            >
                                Demo
                            </button>


                            {/* APK */}
                            {/* <button
                                type="button"
                                className="public-apk-btn"
                                onClick={() => {
                                    // Add APK download URL here
                                }}
                            >
                                <span className="apk-text">APK</span>
                            </button> */}

                        </div>

                    </header>

                    {/* MOBILE ONLY HEADER */}
                    <div className="mobile-public-header">

                        {/* TOP ROW */}
                        <div className="mobile-public-top">

                            {/* LOGO */}
                            <div className="mobile-public-logo">
                                {logoUrl && (
                                    <img
                                        src={logoUrl}
                                        alt="AllPanel777"
                                    />
                                )}
                            </div>

                            {/* APK + LOGIN */}
                            <div className="mobile-public-top-actions">

                                <button
                                    type="button"
                                    className="mobile-apk-btn"
                                    aria-label="Download APK"
                                >
                                    <svg
                                        version="1.1"
                                        id="fi_29544"
                                        xmlns="http://www.w3.org/2000/svg"
                                        xmlnsXlink="http://www.w3.org/1999/xlink"
                                        viewBox="0 0 550.801 550.801"
                                        xmlSpace="preserve"
                                        className="dwld-apk d-md-none"
                                        width="28"
                                        height="28"
                                    >
                                        <g>
                                            <path d="M136.129,282.393c-2.753-9.181-5.508-20.656-7.802-29.834h-0.453c-2.3,9.178-4.602,20.891-7.117,29.834l-9.181,32.827
                                h34.188L136.129,282.393z"></path>
                                            <path d="M270.18,251.641c-7.117,0-11.934,0.686-14.468,1.377v45.67c2.987,0.686,6.661,0.918,11.712,0.918
                                c18.597,0,30.062-9.408,30.062-25.255C297.486,260.128,287.614,251.641,270.18,251.641z"></path>
                                            <path d="M488.427,197.019h-13.226v-63.822c0-0.401-0.063-0.799-0.116-1.205c-0.021-2.531-0.828-5.023-2.563-6.993L366.325,3.694
                                c-0.031-0.034-0.063-0.045-0.084-0.076c-0.633-0.709-1.371-1.298-2.151-1.804c-0.232-0.158-0.465-0.287-0.707-0.422
                                c-0.675-0.366-1.393-0.675-2.131-0.896c-0.2-0.053-0.379-0.135-0.58-0.19C359.871,0.119,359.037,0,358.193,0H97.201
                                c-11.918,0-21.6,9.693-21.6,21.601v175.413H62.378c-17.049,0-30.874,13.818-30.874,30.87v160.542
                                c0,17.044,13.824,30.876,30.874,30.876h13.223V529.2c0,11.907,9.682,21.601,21.6,21.601h356.4c11.907,0,21.601-9.693,21.601-21.601
                                V419.302h13.226c17.044,0,30.87-13.827,30.87-30.87V227.89C519.297,210.832,505.471,197.019,488.427,197.019z M97.201,21.601
                                h250.193v110.51c0,5.967,4.841,10.8,10.8,10.8h95.407v54.108h-356.4V21.601z M332.143,273.444c0,15.14-5.052,27.997-14.222,36.719
                                c-11.944,11.243-29.61,16.3-50.274,16.3c-4.583,0-8.709-0.237-11.929-0.69v55.308h-34.652V228.456
                                c10.79-1.83,25.943-3.206,47.274-3.206c21.584,0,36.951,4.126,47.287,12.382C325.493,245.439,332.143,258.293,332.143,273.444z
                                 M95.516,381.08h-36.26l47.271-154.691h45.9l47.965,154.691h-37.645l-11.929-39.704h-44.292L95.516,381.08z M453.601,523.347
                                h-356.4V419.302h356.4V523.347z M440.259,381.08l-37.874-66.783l-13.31,16.295v50.488h-34.657V226.389h34.657v68.392h0.686
                                c3.438-5.964,7.113-11.47,10.558-16.985l35.121-51.411h42.909l-51.188,65.87l53.937,88.815h-40.838V381.08z"></path>
                                        </g>
                                    </svg>
                                </button>

                                <button
                                    type="button"
                                    className="mobile-login-btn"
                                    onClick={() => setLoginOpen(true)}
                                >
                                    Login
                                </button>

                            </div>

                        </div>


                        {/* BOTTOM ROW */}
                        <div className="mobile-public-bottom">

                            {/* ANNOUNCEMENT */}
                            <div className="mobile-public-announcement">

                                {config?.user_announcement && (
                                    <marquee
                                        scrollAmount="3"
                                        className="mobile-public-marquee"
                                    >
                                        {config?.user_announcement}
                                    </marquee>
                                )}

                                <div className="mobile-public-speaker">
                                    <img
                                        src="https://wver.sprintstaticdata.com/v239/static/front/img/icons/speaker.svg"
                                        alt="Announcement"
                                    />
                                </div>

                            </div>


                            {/* DEMO */}
                            <button
                                type="button"
                                className="mobile-public-demo"
                                onClick={createDemoUser}
                            >
                                Demo
                            </button>


                            {/* SETTINGS */}
                            <div className="mobile-public-settings">

                                <button
                                    type="button"
                                    className="mobile-public-settings-btn"
                                    onClick={() =>
                                        setShowSettings((prev) => !prev)
                                    }
                                    aria-label="Settings"
                                >
                                    <FaCog />
                                </button>


                                {/* SAME THEME DROPDOWN */}
                                <div
                                    className={`public-settings-panel ${showSettings ? "open" : ""
                                        }`}
                                >

                                    <div className="public-settings-title">
                                        Theme
                                    </div>

                                    <div className="public-theme-switch">

                                        <div
                                            className={`public-theme-item ${theme === "dark" ? "active" : ""
                                                }`}
                                            onClick={() =>
                                                changeTheme("dark", setTheme)
                                            }
                                        >
                                            <span>Dark</span>
                                            <FaMoon />
                                        </div>

                                        <div
                                            className={`public-theme-item ${theme === "light" ? "active" : ""
                                                }`}
                                            onClick={() =>
                                                changeTheme("light", setTheme)
                                            }
                                        >
                                            <span>Light</span>
                                            <FaSun />
                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>




                    <div className="public-upcoming">

                        {/* FIXED TITLE */}
                        <div className="upcoming-title1">
                            <span>Upcoming</span>
                            <span>Fixtures</span>
                        </div>

                        {/* AUTO MOVING TICKER */}
                        <div className="upcoming-ticker">
                            <div className="upcoming-track">

                                {/* FIRST SET */}
                                <div className="upcoming-fixtures">
                                    {latestEvents.map((fixture, index) => {
                                        const iconNumber = (index % 8) + 1;

                                        return (
                                            <div className="upcoming-fixture" key={fixture?.id || index}>
                                                <div className="fixture-icon">
                                                    <i className={`d-icon icon-${iconNumber}`}></i>
                                                </div>

                                                <div className="fixture-info">
                                                    <div className="fixture-match">
                                                        {fixture?.name}
                                                    </div>

                                                    <div className="fixture-date">
                                                        {fixture?.date}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* DUPLICATE SET FOR SEAMLESS LOOP */}
                                <div className="upcoming-fixtures">
                                    {latestEvents.map((fixture, index) => {
                                        const iconNumber = (index % 8) + 1;

                                        return (
                                            <div className="upcoming-fixture" key={fixture?.id || index}>
                                                <div className="fixture-icon">
                                                    <i className={`d-icon icon-${iconNumber}`}></i>
                                                </div>

                                                <div className="fixture-info">
                                                    <div className="fixture-match">
                                                        {fixture?.name}
                                                    </div>

                                                    <div className="fixture-date">
                                                        {fixture?.date}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                            </div>

                        </div>

                    </div>


                    {/* BANNER */}
                    <section className="public-banner-section">

                        <img
                            src={banners[bannerIndex]}
                            alt="Banner"
                            className="public-banner"
                        />

                        <div className="banner-dots">
                            {banners.map((_, index) => (
                                <span
                                    key={index}
                                    className={
                                        index === bannerIndex
                                            ? "banner-dot active"
                                            : "banner-dot"
                                    }
                                    onClick={() => setBannerIndex(index)}
                                />
                            ))}
                        </div>

                    </section>


                    <section className="trending-section">

                        <div className="trending-header">
                            <h3 className="casino-section-title">NOW TRENDING</h3>


                        </div>

                        {trendingLoading ? (
                            <div className="trending-loading">Loading games...</div>
                        ) : (
                            <div className="trending-slider" ref={trendingSliderRef}>
                                {trendingGames.slice(0, 50).map((game) => (
                                    <div
                                        className="trending-card"
                                        key={game?._id}
                                        onClick={() => handleTrendingGameClick(game)}
                                    >
                                        <img
                                            src={game?.game_image}
                                            alt={game?.game_name || "Trending Game"}
                                            loading="lazy"
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = "/casino-icons/default.jpg";
                                            }}
                                        />

                                        {!user?.isLogin && (
                                            <div className="trending-login-overlay">
                                                <span>LOGIN</span>
                                                <small>Please login to access!</small>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                    </section>



                    <section className="casino-section">

                        <h3 className="casino-section-title">
                            OUR LIVE CASINOS
                        </h3>

                        {loading ? (
                            <div className="casino-loading">
                                Loading...
                            </div>
                        ) : (
                            <div className="latest-casino-grid">

                                {/* {latestCasinoGames.map((game, index) => (
                                    <div
                                        key={`${game?.gmid}-${index}`}
                                        className="latest-casino-card"
                                        onClick={() => handleGameClick(game)}
                                    >
                                        <img
                                            src={
                                                game?.imgpath
                                                    ? `/casino-icons/lc/${game.imgpath}`
                                                    : `/casino-icons/default.jpg`
                                            }
                                            alt={game?.gname || "Casino"}
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = "/admin/casino-icons/default.jpg";
                                            }}
                                        />

                                        <div className="casino-login-overlay">
                                            LOGIN
                                        </div>
                                    </div>
                                ))} */}

                                {casinoList.map((game, index) => (
                                    <div className="latest-casino-card">
                                        <img

                                            src={
                                                CASINO_GAME_IMAGES[game.gmid]
                                                    ? CASINO_GAME_IMAGES[game.gmid]
                                                    : game?.imgUrl
                                                        ? `${STORAGE_URL}${game.imgUrl}`
                                                        : `/casino-icons/lc/${game.imgpath}`
                                            }
                                            link={`/casino/${game?.gmid}`}
                                            isLock={!user?.role?.length}
                                            errorMessage="Please login to access!"
                                            onClick={() => setLoginOpen(true)}
                                        />
                                        <div className="casino-login-overlay">
                                            LOGIN
                                        </div>
                                    </div>


                                ))}

                            </div>
                        )}

                    </section>


                    {/* WINNERS */}


                    <section className="casino-section winners-section">

                        <h3 className="casino-section-title">
                            TOP WINNERS
                        </h3>

                        <div className="winner-ticker">

                            <div className="winner-track">

                                {/* FIRST SET */}
                                <div className="winner-group">
                                    {winners.map((winner, index) => (
                                        <div className="winner-card" key={`winner-${index}`}>

                                            <div className="winner-avatar">
                                                <img
                                                    src="https://wver.sprintstaticdata.com/v239/static/front/img/user-icon.png"
                                                    alt="user-icon"
                                                />
                                            </div>

                                            <div className="winner-details">

                                                <div className="winner-row">
                                                    <span>Player</span>
                                                    <strong>{winner.name}</strong>
                                                </div>

                                                <div className="winner-row">
                                                    <span>Time</span>
                                                    <strong>{winner.time}</strong>
                                                </div>

                                                <div className="winner-row">
                                                    <span>Win Amount</span>
                                                    <strong>{winner.amount}</strong>
                                                </div>

                                            </div>

                                        </div>
                                    ))}
                                </div>

                                {/* DUPLICATE SET - seamless animation */}
                                <div className="winner-group">
                                    {winners.map((winner, index) => (
                                        <div
                                            className="winner-card"
                                            key={`winner-duplicate-${index}`}
                                        >

                                            <div className="winner-avatar">
                                                <img
                                                    src="https://wver.sprintstaticdata.com/v239/static/front/img/user-icon.png"
                                                    alt="user-icon"
                                                />
                                            </div>

                                            <div className="winner-details">

                                                <div className="winner-row">
                                                    <span>Player</span>
                                                    <strong>{winner.name}</strong>
                                                </div>

                                                <div className="winner-row">
                                                    <span>Time</span>
                                                    <strong>{winner.time}</strong>
                                                </div>

                                                <div className="winner-row">
                                                    <span>Win Amount</span>
                                                    <strong>{winner.amount}</strong>
                                                </div>

                                            </div>

                                        </div>
                                    ))}
                                </div>

                            </div>

                        </div>

                    </section>


                    <Footer />

                </div>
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
                <div className="compact-btn-box">
                    <button
                        type="button"
                        className="compact-demo-btn demo-btn"
                        onClick={createDemoUser}
                    >
                        DEMO
                    </button>
                </div>

            </div>


            <CommonModal
                show={loginOpen}
                onHide={() => setLoginOpen(false)}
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
                    onClose={() => setLoginOpen(false)}
                />
            </CommonModal>

        </>
    );
};

export default PublicCasinoHome;