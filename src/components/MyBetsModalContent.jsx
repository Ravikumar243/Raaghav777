
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./MyBetsModalContent.css";

const getCategory = (row) => {
    const type = String(row?.BetCategory ?? "normal").toLowerCase();

    // Group regular match markets into one Normal tab
    if (["match", "match1", "normal", "bookmaker"].includes(type)) {
        return "normal";
    }

    return type;
};


const getBetType = (row) => {
    // 1. First check the existing fields.
    // This preserves the working GameDetailPage logic.
    const type = String(
        row?.BetType ??
        row?.betType ??
        row?.Type ??
        row?.type ??
        row?.side ??
        ""
    ).toLowerCase();

    if (type.includes("back")) return "back";
    if (type.includes("lay")) return "lay";

    // 2. Fallback for casino bets:
    // Read the className from the React elements.
    const elementClasses = [
        row?.["Matched Bet"]?.props?.className,
        row?.Odds?.props?.className,
        row?.Stake?.props?.className,
    ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

    if (elementClasses.split(/\s+/).includes("back")) {
        return "back";
    }

    if (elementClasses.split(/\s+/).includes("lay")) {
        return "lay";
    }

    return "";
};


const getCategoryLabel = (category) => {
    if (category === "normal") return "Normal";
    return category;
};

const MyBetsModalContent = ({ rows = [], isCasino = false }) => {
    const [activeTab, setActiveTab] = useState("");
    const tabsContainerRef = useRef(null);

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const tabs = useMemo(() => {
        const groups = new Map();

        rows.forEach((row) => {
            const category = getCategory(row);

            if (!groups.has(category)) {
                groups.set(category, []);
            }

            groups.get(category).push(row);
        });

        return Array.from(groups.entries()).map(([id, bets]) => ({
            id,
            label: `${getCategoryLabel(id)} (${bets.length})`,
            bets,
        }));
    }, [rows]);

    // Select the first available category when bets change
    useEffect(() => {
        if (!tabs.length) {
            setActiveTab("");
            return;
        }

        setActiveTab((current) =>
            tabs.some((tab) => tab.id === current)
                ? current
                : tabs[0].id
        );
    }, [tabs]);

    const activeBets =
        tabs.find((tab) => tab.id === activeTab)?.bets ?? [];




    const updateArrowVisibility = () => {
        const container = tabsContainerRef.current;
        if (!container) return;

        const hasOverflow =
            container.scrollWidth > container.clientWidth + 2;

        setCanScrollLeft(hasOverflow && container.scrollLeft > 2);
        setCanScrollRight(
            hasOverflow &&
            container.scrollLeft + container.clientWidth <
            container.scrollWidth - 2
        );
    };

    useEffect(() => {
        const container = tabsContainerRef.current;
        if (!container) return;

        const observer = new ResizeObserver(() => {
            requestAnimationFrame(updateArrowVisibility);
        });

        observer.observe(container);

        // Observe the tabs too, since their widths may change
        container.querySelectorAll(".my-bets-tab").forEach((tab) => {
            observer.observe(tab);
        });

        container.addEventListener("scroll", updateArrowVisibility);
        window.addEventListener("resize", updateArrowVisibility);

        requestAnimationFrame(updateArrowVisibility);

        return () => {
            observer.disconnect();
            container.removeEventListener("scroll", updateArrowVisibility);
            window.removeEventListener("resize", updateArrowVisibility);
        };
    }, [tabs]);



    const scrollTabs = (direction) => {
        const container = tabsContainerRef.current;
        if (!container) return;

        const tabElements = container.querySelectorAll(".my-bets-tab");
        if (!tabElements.length) return;

        const currentScroll = container.scrollLeft;
        const containerRect = container.getBoundingClientRect();

        if (direction === 1) {
            // Move to the next tab
            const nextTab = Array.from(tabElements).find((tab) => {
                return tab.offsetLeft > currentScroll + 1;
            });

            if (nextTab) {
                container.scrollTo({
                    left: nextTab.offsetLeft - container.offsetLeft,
                    behavior: "smooth",
                });
            }
        } else {
            // Move to the previous tab
            const previousTabs = Array.from(tabElements).filter((tab) => {
                return tab.offsetLeft < currentScroll - 1;
            });

            const previousTab = previousTabs[previousTabs.length - 1];

            if (previousTab) {
                container.scrollTo({
                    left: previousTab.offsetLeft - container.offsetLeft,
                    behavior: "smooth",
                });
            } else {
                container.scrollTo({
                    left: 0,
                    behavior: "smooth",
                });
            }
        }
    };


    return (
        <div className={`my-bets-content ${isCasino ? "p-2 casino-my-bets-content" : ""}`}>
            {isCasino ? (
                activeBets.length > 0 && (
                    <div className="casino-bets-header my-bets-section-title">
                        <span>Matched Bets</span>
                        <span>Odds</span>
                        <span>Stake</span>
                    </div>
                )
            ) : (
                <div className="my-bets-section-title">
                    Matched Bets
                </div>
            )
            }



            {!isCasino && tabs.length > 0 ? (
                <div className="my-bets-tabs-row">
                    {/* {canScrollLeft && ( */}
                    <button
                        type="button"
                        className="my-bets-tab-arrow"
                        onClick={() => scrollTabs(-1)}
                        aria-label="Previous tabs"
                    >
                        ‹
                    </button>
                    {/* )} */}

                    <div
                        className="my-bets-tabs"
                        ref={tabsContainerRef}
                    >
                        {tabs.map((tab) => (
                            <button
                                type="button"
                                key={tab.id}
                                className={`my-bets-tab ${activeTab === tab.id ? "active" : ""
                                    }`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* {canScrollRight && ( */}
                    <button
                        type="button"
                        className="my-bets-tab-arrow"
                        onClick={() => scrollTabs(1)}
                        aria-label="Next tabs"
                    >
                        ›
                    </button>
                    {/* )} */}
                </div>
            ) : null}

            {activeBets.length > 0 ? (
                <div className={`my-bets-list ${isCasino ? "my-casino-bet-list" : ""}`}>
                    {activeBets.map((row, index) => {
                        const betType = getBetType(row);

                        return (
                            <div
                                className={`my-bet-item ${betType ? `bet-${betType}` : ""}`}
                                key={row.id ?? index}
                            >
                                <div className="my-bet-details">
                                    <div className="my-bet-name">
                                        {row["Matched Bet"] ?? "-"}
                                    </div>

                                    <div className="my-bet-odds">
                                        {row.Odds ?? "-"}
                                    </div>

                                    <div className="my-bet-stake">
                                        {row.Stake ?? "-"}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="">

                </div>
            )}
        </div>
    );
};

export default MyBetsModalContent;
