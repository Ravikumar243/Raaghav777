import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Worli3.css";
import BetLock from "./BetLock";
import { getWorliMatkaData } from "@/services/dashboard";
import { showToast } from "@/libs/toast-utilis";
import { playCoinSound } from "@/libs/sound";

const WORLI3_TABS = [
    { id: "jodi", label: "Jodi", sid: 0 },
    { id: "single", label: "Single", sid: 1 },
    { id: "pana", label: "Pana", sid: 2 },
    { id: "sp", label: "SP", sid: 3 },
    { id: "dp", label: "DP", sid: 4 },
    { id: "trio", label: "Trio", sid: 5 },
    { id: "cycle", label: "Cycle", sid: 6 },
    { id: "motorsp", label: "Motor SP", sid: 7 },
    { id: "chart56", label: "56 Charts", sid: 8 },
    { id: "chart64", label: "64 Charts", sid: 9 },
    { id: "abr", label: "ABR", sid: 10 },
    { id: "commonsp", label: "Common SP", sid: 11 },
    { id: "commondp", label: "Common DP", sid: 12 },
    { id: "colordp", label: "Color DP", sid: 13 },
];

const LOCATIONS = [
    "Diamond",
    "World",
    "Taj",
    "Lords",
    "Riga",
    "Asia",
    "Gulf",
];

const CHIP_VALUES = [
    { label: "25", val: 25 },
    { label: "50", val: 50 },
    { label: "100", val: 100 },
    { label: "200", val: 200 },
    { label: "500", val: 500 },
    { label: "1K", val: 1000 },
];

const MAX_LIMIT = 1000;

// Vector Casino Poker Chip
const CasinoChip = ({
    value,
    isPurple = false,
    isSelected = false,
    onClick,
}) => {
    const baseFill = isPurple ? "#7a1f8c" : "#0f7684";
    const innerFill = isPurple ? "#4a1259" : "#0a5661";
    const ringAccent = isPurple ? "#9c27b0" : "#0097a7";

    return (
        <div
            className={`worli3-casino-chip ${isPurple ? "chip-purple" : "chip-teal"} ${isSelected ? "chip-active-glow" : ""
                }`}
            onClick={onClick}
            role="button"
            tabIndex={0}
            title={isPurple ? `Coin Amount: ${value}` : `Add ${value}`}
        >
            <svg viewBox="0 0 44 44" width="40" height="40" className="worli3-chip-svg">
                {isSelected && (
                    <circle
                        cx="22"
                        cy="22"
                        r="20.5"
                        fill="none"
                        stroke="#00e676"
                        strokeWidth="3"
                        className="worli3-chip-glow-circle"
                    />
                )}
                <circle cx="22" cy="22" r="19" fill={baseFill} />
                <circle
                    cx="22"
                    cy="22"
                    r="16.5"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4.8"
                    strokeDasharray="4.2 6.5"
                />
                <circle
                    cx="22"
                    cy="22"
                    r="13"
                    fill={innerFill}
                    stroke={ringAccent}
                    strokeWidth="1"
                />
                <circle
                    cx="22"
                    cy="22"
                    r="11"
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="0.8"
                    strokeDasharray="2 2"
                />
                <text
                    x="22"
                    y="26.5"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontFamily="'Roboto Condensed', -apple-system, BlinkMacSystemFont, Arial, sans-serif"
                    fontWeight="bold"
                    fontSize={
                        String(value).length > 4
                            ? "8.5px"
                            : String(value).length > 3
                                ? "10px"
                                : String(value).length > 2
                                    ? "11.5px"
                                    : "13px"
                    }
                >
                    {value}
                </text>
            </svg>
        </div>
    );
};

const Worli3 = ({
    data,
    selectedMarket,
    gameEtId = "worli3",
    onSelect,
    stake = 0,
    setStake = () => { },
    selectedBet,
    lastResultData,
}) => {
    const [activeTab, setActiveTab] = useState("jodi"); // match image default
    const [coinAmount, setCoinAmount] = useState(0);
    const [activeChip, setActiveChip] = useState(null);
    const [selectedLocation, setSelectedLocation] = useState("Diamond");
    const [selectedCell, setSelectedCell] = useState(null);
    const [ratesData, setRatesData] = useState(null);
    const [activePanaType, setActivePanaType] = useState("sp");

    useEffect(() => {
        setStake?.(0);
    }, [setStake]);


    console.log(selectedMarket, "selectedMarket");
    const currentMarket = {
        ...(selectedMarket || (Array.isArray(data) ? data[0] : data) || {}),
        max: MAX_LIMIT,
    };

    // Check whether selected market name contains CLOSE
    const isCloseMarket = currentMarket?.mname
        ?.toLowerCase()
        .includes("close");

    // Lock only Jodi section
    const isJodiLocked = isCloseMarket;

    useEffect(() => {
        if (isCloseMarket) {
            setActiveTab("single");
        } else {
            setActiveTab("jodi");
        }

        setSelectedCell(null);
    }, [currentMarket?.mid, currentMarket?.mname]);

    useEffect(() => {
        const fetchRates = async () => {
            try {
                const tabObj = WORLI3_TABS.find((t) => t.id === activeTab);
                const res = await getWorliMatkaData({
                    sid: tabObj?.sid ?? 1,
                    gType: "worli3",
                });
                setRatesData(res?.Table?.[0]);
            } catch {
                // silent
            }
        };
        fetchRates();
    }, [activeTab]);

    const handleChipClick = (amount) => {
        const nextAmount = (coinAmount || 0) + amount;
        if (nextAmount > MAX_LIMIT) {
            showToast.error("Maximum limit is 1k");
            return;
        }
        playCoinSound();
        setActiveChip(amount);
        setCoinAmount(nextAmount);
        setStake(nextAmount);
    };

    const handleResetCoins = () => {
        setCoinAmount(0);
        setStake(0);
        setActiveChip(null);
    };

    const handleCellSelect = (value, label, multiple = 1, subtype = "single") => {
        if (activeTab === "jodi" && isJodiLocked) return;

        // Cycle and Motor SP: select digits only
        if (activeTab === "cycle" || activeTab === "motorsp") {
            const currentDigits = selectedCell?.value || [];

            if (currentDigits.length >= 2) {
                showToast.error("Maximum 2 digits allowed");
                return;
            }

            if (currentDigits.includes(value)) return;

            setSelectedCell({
                value: [...currentDigits, value],
                clear: () => setSelectedCell(null),
            });

            return;
        }

        // Existing validation for other tabs
        if (!coinAmount || coinAmount <= 0) {
            showToast.error("Please select coin!!!");
            return;
        }

        if (coinAmount > MAX_LIMIT || coinAmount * multiple > MAX_LIMIT) {
            showToast.error("Maximum limit is 1k");
            return;
        }


        // Existing functionality for other tabs
        const currentOdds =
            subtype === "single"
                ? ratesData?.single || 9.5
                : subtype === "multi"
                    ? ratesData?.multi || 9.5
                    : ratesData?.sp || 9.5;

        const selectedData = {
            value: [value],
            clear: () => setSelectedCell(null),
        };

        setSelectedCell(selectedData);

        const betItem = {
            ...currentMarket,
            sid: WORLI3_TABS.find((t) => t.id === activeTab)?.sid ?? 1,
            otype: "back",
            nat: `${label} ${activeTab.toUpperCase()}`,
            b: currentOdds,
            subtype: subtype,
            stakeMultiple: multiple,
            coinAmount: coinAmount,
            amount: coinAmount * multiple,
            max: MAX_LIMIT,
        };

        onSelect(betItem, currentMarket, null, selectedData);
    };


    const handleCycleMotorPlaceBet = () => {

        const digits = selectedCell?.value || [];

        if (digits.length !== 2) {
            showToast.error("Please select exactly 2 digits");
            return;
        }

        if (!coinAmount || coinAmount <= 0) {
            showToast.error("Please select coin!!!");
            return;
        }

        const number = digits.join("");

        const currentOdds = ratesData?.sp || 9.5;

        const selectedData = {
            value: [number],
            clear: () => setSelectedCell(null),
        };

        const betItem = {
            ...currentMarket,
            sid: WORLI3_TABS.find((t) => t.id === activeTab)?.sid ?? 1,
            otype: "back",
            nat: `${number} ${activeTab.toUpperCase()}`,
            b: currentOdds,
            subtype: activeTab,
            stakeMultiple: 1,
            coinAmount: coinAmount,
            amount: coinAmount,
            max: MAX_LIMIT,
        };

        onSelect(betItem, currentMarket, null, selectedData);
    };


    const PANA_COLUMNS = [
        ["128", "137", "146", "236", "245", "290", "380", "470", "489", "560", "579", "678"],
        ["129", "138", "147", "156", "237", "246", "345", "390", "480", "570", "589", "679"],
        ["120", "139", "148", "157", "238", "247", "256", "346", "490", "580", "670", "689"],
        ["130", "149", "158", "167", "239", "248", "257", "347", "356", "590", "680", "789"],
        ["140", "159", "168", "230", "249", "258", "267", "348", "357", "456", "690", "780"],
        ["123", "150", "169", "178", "240", "259", "268", "349", "358", "367", "457", "790"],
        ["124", "160", "179", "250", "269", "278", "340", "359", "368", "458", "467", "890"],
        ["125", "134", "170", "189", "260", "279", "350", "369", "378", "459", "468", "567"],
        ["126", "135", "180", "234", "270", "289", "360", "379", "450", "469", "478", "568"],
        ["127", "136", "145", "190", "235", "280", "370", "389", "460", "479", "568", "578"],
    ];

    const DP_PANA_COLUMNS = [
        ["100", "119", "155", "227", "335", "344", "399", "588", "669"],
        ["110", "200", "228", "255", "336", "499", "660", "688", "778"],
        ["166", "229", "300", "337", "355", "445", "599", "779", "788"],
        ["112", "220", "266", "338", "400", "446", "455", "699", "770"],
        ["113", "122", "177", "339", "366", "447", "500", "799", "889"],
        ["114", "277", "330", "448", "466", "556", "600", "880", "899"],
        ["115", "133", "188", "223", "377", "449", "557", "566", "700"],
        ["116", "224", "233", "288", "440", "477", "558", "800", "990"],
        ["117", "144", "199", "225", "388", "559", "577", "667", "900"],
        ["118", "226", "244", "299", "334", "488", "550", "668", "677"],
    ];

    const TP_PANA_NUMBERS = [
        "777", "444", "111", "888", "555",
        "222", "999", "666", "333", "000"
    ];


    const renderDigitCells = () => (
        <div className="worli3-custom-number-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                <div
                    key={num}
                    className={`worli3-cell ${selectedCell?.value?.includes(num) ? "selected" : ""
                        }`}
                    onClick={() =>
                        handleCellSelect(num, num, 1, activeTab)
                    }
                >
                    <span className="worli3-cell-3d">{num}</span>
                </div>
            ))}
        </div>
    );

    const renderAllCell = (label) => (
        <div
            className={`worli3-custom-all-cell ${selectedCell?.value?.includes(label) ? "selected" : ""
                }`}
            onClick={() =>
                handleCellSelect(label, label, 1, "multi")
            }
        >
            <span className="worli3-cell-title">{label}</span>
        </div>
    );

    const renderNumberAllBoard = (label) => (
        <div className="worli3-number-all-board">
            {renderDigitCells()}
            {renderAllCell(label)}
        </div>
    );




    const renderNumberOnlyBoard = () => (
        <div className="worli3-number-only-board">
            <div className="worli3-custom-number-grid">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                    <div
                        key={num}
                        className={`worli3-cell ${selectedCell?.value?.includes(num) ? "selected" : ""
                            }`}
                        onClick={() => handleCellSelect(num, num, 1, activeTab)}
                    >
                        <span className="worli3-cell-3d">{num}</span>
                    </div>
                ))}
            </div>

            <div className="worli3-cycle-actions">
                <div className="worli3-cycle-selected">
                    {selectedCell?.value?.length >= 1 && (
                        <strong>
                            {selectedCell.value.join("")}{" "}
                            {activeTab === "cycle" ? "Cycle" : "Motor SP"}
                        </strong>
                    )}
                </div>

                <div className="worli3-cycle-buttons">
                    <div
                        className="worli3-clear-btn"
                        onClick={() => setSelectedCell(null)}
                    >
                        Clear
                    </div>

                    <div
                        className={`worli3-place-btn ${selectedCell?.value?.length !== 2 ? "disabled" : ""
                            }`}
                        onClick={() => {
                            if (selectedCell?.value?.length !== 2) return;
                            handleCycleMotorPlaceBet();
                        }}
                    >
                        Place Bet
                    </div>
                </div>
            </div>
        </div>
    );



    const renderPanaColumns = (columns) => (
        <div className="worli3-pana-columns">
            {columns.map((numbers, columnIndex) => {
                const digit = columnIndex === 9 ? 0 : columnIndex + 1;

                return (
                    <div className="worli3-pana-column" key={digit}>
                        <div className="worli3-pana-digit">{digit}</div>

                        {numbers.map((number) => (
                            <div
                                key={number}
                                className={`worli3-pana-number ${selectedCell?.value?.includes(number)
                                    ? "selected"
                                    : ""
                                    }`}
                                onClick={() =>
                                    handleCellSelect(number, number, 1, "pana")
                                }
                            >
                                {number}
                            </div>
                        ))}
                    </div>
                );
            })}
        </div>
    );


    const renderTabContent = () => {
        switch (activeTab) {
            case "jodi":
                return (
                    <div className="worli3-jodi-grid">

                        {Array.from({ length: 100 }, (_, i) => {
                            const value = String(i).padStart(2, "0");

                            return (
                                <div
                                    key={value}
                                    className={`worli3-jodi-cell ${selectedCell?.value?.includes(value) ? "selected" : ""
                                        }`}
                                    onClick={() =>
                                        handleCellSelect(value, value, 1, "jodi")
                                    }
                                >
                                    {value}
                                </div>
                            );
                        })}
                    </div>
                );

            case "single":
                return (
                    <div className="worli3-single-grid">
                        {[
                            {
                                numbers: [1, 2, 3, 4, 5],
                                line: "Line 1",
                                lineNumbers: "1|2|3|4|5",
                                extra: "ODD",
                                extraNumbers: "1|3|5|7|9",
                            },
                            {
                                numbers: [6, 7, 8, 9, 0],
                                line: "Line 2",
                                lineNumbers: "6|7|8|9|0",
                                extra: "EVEN",
                                extraNumbers: "2|4|6|8|0",
                            },
                        ].map((row) => (
                            <div className="worli3-single-row" key={row.line}>
                                {row.numbers.map((num) => (
                                    <div
                                        key={num}
                                        className={`worli3-cell ${selectedCell?.value?.includes(num) ? "selected" : ""
                                            }`}
                                        onClick={() =>
                                            handleCellSelect(num, num, 1, "single")
                                        }
                                    >
                                        <span className="worli3-cell-3d">{num}</span>
                                    </div>
                                ))}

                                <div
                                    className={`worli3-cell worli3-cell-action ${selectedCell?.value?.includes(row.line) ? "selected" : ""
                                        }`}
                                    onClick={() =>
                                        handleCellSelect(row.line, row.line, 5, "multi")
                                    }
                                >
                                    <span className="worli3-cell-title">
                                        {row.line.toUpperCase()}
                                    </span>
                                    <span className="worli3-cell-sub">
                                        {row.lineNumbers}
                                    </span>
                                </div>

                                <div
                                    className={`worli3-cell worli3-cell-action ${selectedCell?.value?.includes(row.extra) ? "selected" : ""
                                        }`}
                                    onClick={() =>
                                        handleCellSelect(row.extra, row.extra, 5, "multi")
                                    }
                                >
                                    <span className="worli3-cell-title">{row.extra}</span>
                                    <span className="worli3-cell-sub">
                                        {row.extraNumbers}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                );


            case "pana":
                return (
                    <div className="worli3-pana-board">

                        {/* Inner Pana Tabs */}
                        <div className="worli3-pana-tabs">
                            <button
                                type="button"
                                className={`worli3-pana-tab ${activePanaType === "sp" ? "active" : ""
                                    }`}
                                onClick={() => {
                                    setActivePanaType("sp");
                                    setSelectedCell(null);
                                }}
                            >
                                SP PANA (0)
                            </button>

                            <button
                                type="button"
                                className={`worli3-pana-tab ${activePanaType === "dp" ? "active" : ""
                                    }`}
                                onClick={() => {
                                    setActivePanaType("dp");
                                    setSelectedCell(null);
                                }}
                            >
                                DP PANA &amp; TRIO (0 &amp; 0)
                            </button>
                        </div>

                        {activePanaType === "sp" ? (
                            /* Default SP PANA */
                            <div className="worli3-pana-section">
                                {renderPanaColumns(PANA_COLUMNS)}
                            </div>
                        ) : (
                            /* DP PANA + TP PANA */
                            <div className="worli3-dp-pana-section">

                                <h3 className="worli3-pana-section-title">
                                    DP PANA
                                </h3>

                                {renderPanaColumns(DP_PANA_COLUMNS)}

                                <h3 className="worli3-pana-section-title worli3-tp-title">
                                    TP PANA
                                </h3>

                                <div className="worli3-tp-pana-grid">
                                    {TP_PANA_NUMBERS.map((number) => (
                                        <div
                                            key={number}
                                            className={`worli3-tp-pana-cell ${selectedCell?.value?.includes(number)
                                                ? "selected"
                                                : ""
                                                }`}
                                            onClick={() =>
                                                handleCellSelect(
                                                    number,
                                                    number,
                                                    1,
                                                    "pana"
                                                )
                                            }
                                        >
                                            {number}
                                        </div>
                                    ))}
                                </div>

                            </div>
                        )}

                    </div>
                );


            case "sp":
                return (
                    <div className="worli3-sp-board">
                        <div className="worli3-sp-numbers">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                                <div
                                    key={num}
                                    className={`worli3-cell ${selectedCell?.value?.includes(num) ? "selected" : ""
                                        }`}
                                    onClick={() =>
                                        handleCellSelect(num, num, 1, "sp")
                                    }
                                >
                                    <span className="worli3-cell-3d">{num}</span>
                                </div>
                            ))}
                        </div>

                        <div
                            className={`worli3-cell worli3-sp-all ${selectedCell?.value?.includes("SP ALL") ? "selected" : ""
                                }`}
                            onClick={() =>
                                handleCellSelect("SP ALL", "SP ALL", 1, "sp")
                            }
                        >
                            <span className="worli3-cell-title">SP ALL</span>
                        </div>
                    </div>
                );


            case "dp":
                return renderNumberAllBoard("DP ALL");

            case "trio":
                return (
                    <div className="worli3-trio-board">
                        {renderAllCell("ALL TRIO")}
                    </div>
                );

            case "cycle":
            case "motorsp":
                return renderNumberOnlyBoard();

            case "chart56":
                return renderNumberAllBoard("56 ALL");

            case "chart64":
                return renderNumberAllBoard("64 ALL");

            case "abr":
                return (
                    <div className="worli3-abr-board">
                        <div className="worli3-abr-left">
                            {["A", "B", "R", "AB", "AR", "BR"].map((value) => (
                                <div
                                    key={value}
                                    className={`worli3-abr-cell ${selectedCell?.value?.includes(value)
                                        ? "selected"
                                        : ""
                                        }`}
                                    onClick={() =>
                                        handleCellSelect(value, value, 1, "multi")
                                    }
                                >
                                    {value}
                                </div>
                            ))}
                        </div>

                        <div className="worli3-abr-right">
                            {["ABR", "ABR CUT"].map((value) => (
                                <div
                                    key={value}
                                    className={`worli3-abr-cell ${selectedCell?.value?.includes(value)
                                        ? "selected"
                                        : ""
                                        }`}
                                    onClick={() =>
                                        handleCellSelect(value, value, 1, "multi")
                                    }
                                >
                                    {value}
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case "commonsp":
            case "commondp":
                return renderNumberOnlyBoard();

            case "colordp":
                return renderNumberAllBoard("COLOR DP ALL");

        }
    };


    return (
        <div className="worli3-main-container">
            {/* ===== 1-Click Bet Bar (matches screenshot) ===== */}
            <div className="worli3-coin-bar">
                <div className="worli3-coin-label">
                    SET YOUR COIN AMOUNT
                    AND START 1-CLICK BET!
                </div>

                <button type="button" className="worli3-reset-btn" onClick={handleResetCoins}>
                    Reset
                </button>

            </div>
            <div className="worli3-chip-section">

                <CasinoChip value={coinAmount || 0} isPurple={true} isSelected={false} onClick={() => { }} />

                <span className="worli3-equal-sign">=</span>

                <div className="worli3-chip-group">
                    {CHIP_VALUES.map((chip) => (
                        <div key={chip.label} className="worli3-chip-item-wrap">

                            <CasinoChip
                                value={chip.label}
                                isPurple={false}
                                isSelected={activeChip === chip.val}
                                onClick={() => handleChipClick(chip.val)}
                            />
                            <span className="worli3-chip-plus">+</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ===== Main Layout ===== */}
            <div className="worli3-body-layout">
                {/* Left Vertical Tabs */}
                <div className="worli3-sidebar-tabs">
                    {WORLI3_TABS.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                className={`worli3-tab-item ${isActive ? "active" : ""}`}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    setSelectedCell(null);
                                }}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Right Content */}
                <div className="worli3-content-area position-relative">
                    <div className="worli3-game-board">
                        {activeTab !== "pana" && (
                            <div className="matka-market-odds">
                                <div>0</div>
                                {activeTab === "single" && (
                                    <div>0</div>
                                )}

                            </div>
                        )}

                        {renderTabContent()}

                        {activeTab === "jodi" && isJodiLocked && (
                            <div className="worli3-suspended-overlay">
                                <div className="worli3-suspended-lock">
                                    <div className="lock-img" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>


        </div>
    );
};

export default Worli3;