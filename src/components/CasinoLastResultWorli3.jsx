
import React, { useState } from "react";
import "./CasinoLastResultWorli3.css";

const MARKETS = [
    "Diamond",
    "World",
    "Taj",
    "Lords",
    "Riga",
    "Asia",
    "Gulf",
];

const WEEK_DAYS = [
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
];

const CasinoLastResultWorli3 = ({ results = [], gameEtId }) => {
    const [showCalendar, setShowCalendar] = useState(false);
    const [selectedMarket, setSelectedMarket] = useState("");
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);

    // Open calendar for selected market
    const handleMarketClick = (market) => {
        setSelectedMarket(market);
        setCurrentMonth(new Date());
        setSelectedDate(null);
        setShowCalendar(true);
    };

    // Previous month
    const handlePreviousMonth = () => {
        setCurrentMonth((prev) =>
            new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
        );
    };

    // Next month
    const handleNextMonth = () => {
        setCurrentMonth((prev) =>
            new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
        );
    };

    // Generate calendar dates (Monday first)
    const getCalendarDates = () => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();

        const firstDay = new Date(year, month, 1);
        const totalDays = new Date(year, month + 1, 0).getDate();

        const startOffset = (firstDay.getDay() + 6) % 7;
        const totalCells = Math.ceil((startOffset + totalDays) / 7) * 7;

        return Array.from({ length: totalCells }, (_, index) => {
            const date = index - startOffset + 1;

            return date > 0 && date <= totalDays ? date : null;
        });
    };

    const calendarDates = getCalendarDates();

    const monthName = currentMonth.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });

    return (
        <>
            {/* LAST RESULTS SECTION */}
            <div className="worli3-custom-last-results">

                <div className="worli3-custom-last-results-grid">

                    {MARKETS.map((market) => (
                        <button
                            type="button"
                            key={market}
                            className="worli3-custom-result-button"
                            onClick={() => handleMarketClick(market)}
                        >
                            {market}
                        </button>
                    ))}

                    <button
                        type="button"
                        className="worli3-custom-result-button"
                        onClick={() => {
                            window.location.href =
                                `/casino-results?type=${gameEtId || "worli3"}`;
                        }}
                    >
                        ...
                    </button>

                </div>
            </div>

            {/* CALENDAR MODAL */}
            {showCalendar && (
                <div
                    className="worli3-calendar-overlay"
                    onClick={() => setShowCalendar(false)}
                >
                    <div
                        className="worli3-calendar-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* HEADER */}
                        <div className="worli3-calendar-header">
                            <span>Result {selectedMarket}</span>

                            <button
                                type="button"
                                className="worli3-calendar-close"
                                onClick={() => setShowCalendar(false)}
                            >
                                &times;
                            </button>
                        </div>

                        {/* CALENDAR BODY */}
                        <div className="worli3-calendar-body">

                            {/* MONTH NAVIGATION */}
                            <div className="worli3-calendar-month-header">

                                <button
                                    type="button"
                                    onClick={handlePreviousMonth}
                                >
                                    «
                                </button>

                                <span>{monthName}</span>

                                <button
                                    type="button"
                                    onClick={handleNextMonth}
                                >
                                    »
                                </button>

                            </div>

                            {/* WEEK DAYS */}
                            <div className="worli3-calendar-weekdays">
                                {WEEK_DAYS.map((day) => (
                                    <div key={day}>{day}</div>
                                ))}
                            </div>

                            {/* CALENDAR DATES */}
                            <div className="worli3-calendar-dates">

                                {calendarDates.map((date, index) => (
                                    <div
                                        key={index}
                                        className="worli3-calendar-date-cell"
                                    >
                                        {date !== null && (
                                            <button
                                                type="button"
                                                className={
                                                    selectedDate === date
                                                        ? "active"
                                                        : ""
                                                }
                                                onClick={() =>
                                                    setSelectedDate(date)
                                                }
                                            >
                                                {date}
                                            </button>
                                        )}
                                    </div>
                                ))}

                            </div>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
};

export default CasinoLastResultWorli3;
