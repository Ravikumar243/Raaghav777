import React from "react";
import "./Teen33A.css";
import BetLock from "./BetLock";

const TeenInstant3 = ({ data, onSelect, bookBet }) => {
    if (!data || !data?.sub) return null;

    const matchBets = data.sub.filter(
        (item) => item.etype?.toLowerCase() === "match"
    );

    const playerBets = [0, 1, 2, 3].map((index) => {
        return (
            matchBets[index] || {
                nat: `Player ${index + 8}`,
                sid: `default-${index + 8}`,
                b: 0,
                l: 0,
                gstatus: "",
            }
        );
    });

    const spotsData = bookBet?.spotsData?.find(
        (item) => item?.mid == data?.mid
    );

    const getProfitLoss = (sid) => {
        return spotsData?.sdata?.find(
            (item) => String(item?.sid) === String(sid)
        );
    };

    /* =====================================================
       NEW ODDS CELL
       ===================================================== */

    const getOddsCell = (player, type) => {
        const isSuspended = player?.gstatus === "SUSPENDED";
        const value = type === "back" ? player?.b : player?.l;

        return (
            <div
                className={`teen33-new-odd-cell ${type === "back"
                        ? "teen33-new-back-cell"
                        : "teen33-new-lay-cell"
                    } ${isSuspended ? "teen33-new-locked" : ""}`}
                onClick={() =>
                    !isSuspended &&
                    onSelect(
                        {
                            ...player,
                            otype: type,
                        },
                        data
                    )
                }
            >
                {isSuspended ? (
                    <BetLock content={<div className="lock-img" />} />
                ) : (
                    value ?? 0
                )}
            </div>
        );
    };

    return (
        <div
            className="teen33-new-wrapper"
            style={{ marginTop: "5px" }}
        >

            {/* =====================================================
          DESKTOP
          PLAYER A | BACK | LAY || PLAYER B | BACK | LAY
      ===================================================== */}

            <div className="teen33-new-desktop">

                {/* =================================================
            PLAYER A
        ================================================= */}

                <div className="teen33-new-player-side">

                    {/* HEADER */}

                    <div className="teen33-new-header">

                        <div className="teen33-new-player-title teen33-new-player-a">
                            Player A
                        </div>

                        <div className="teen33-new-column-title">
                            Back
                        </div>

                        <div className="teen33-new-column-title">
                            Lay
                        </div>

                    </div>


                    {/* MAIN ROW */}

                    <div className="teen33-new-main-row">

                        <div className="teen33-new-main-box">
                            Main
                        </div>

                        {getOddsCell(playerBets[0], "back")}

                        {getOddsCell(playerBets[0], "lay")}

                    </div>

                </div>


                {/* =================================================
            CENTER DIVIDER
        ================================================= */}

                <div className="teen33-new-center-divider" />


                {/* =================================================
            PLAYER B
        ================================================= */}

                <div className="teen33-new-player-side">

                    {/* HEADER */}

                    <div className="teen33-new-header">

                        <div className="teen33-new-player-title teen33-new-player-b">
                            Player B
                        </div>

                        <div className="teen33-new-column-title">
                            Back
                        </div>

                        <div className="teen33-new-column-title">
                            Lay
                        </div>

                    </div>


                    {/* MAIN ROW */}

                    <div className="teen33-new-main-row">

                        <div className="teen33-new-main-box">
                            Main
                        </div>

                        {getOddsCell(playerBets[1], "back")}

                        {getOddsCell(playerBets[1], "lay")}

                    </div>

                </div>

            </div>


            {/* =====================================================
          MOBILE
          MAIN | BACK | LAY
          PLAYER A
          PLAYER B
      ===================================================== */}

            <div className="teen33-new-mobile">

                {/* MOBILE HEADER */}

                <div className="teen33-new-mobile-header">

                    <div className="teen33-new-mobile-title">
                        Main
                    </div>

                    <div className="teen33-new-mobile-title">
                        Back
                    </div>

                    <div className="teen33-new-mobile-title">
                        Lay
                    </div>

                </div>


                {/* =================================================
            PLAYER A
        ================================================= */}

                {[playerBets[0], playerBets[1]].map((player, index) => {

                    const profitLoss = getProfitLoss(player?.sid);

                    return (
                        <div
                            className="teen33-new-mobile-row"
                            key={`teen33-mobile-${data?.gtype}-${player?.sid}`}
                        >

                            {/* PLAYER */}

                            <div
                                className={`teen33-new-mobile-player ${index === 0
                                        ? "teen33-new-mobile-player-a"
                                        : "teen33-new-mobile-player-b"
                                    }`}
                            >
                                <span className="teen33-new-mobile-player-name">
                                    {player?.nat}
                                </span>

                                {profitLoss && (
                                    <span
                                        className={`casino-nation-book market-book ${profitLoss.amount >= 0
                                                ? "text-success"
                                                : "text-danger"
                                            }`}
                                    >
                                        {profitLoss.amount}
                                    </span>
                                )}
                            </div>


                            {/* BACK */}

                            <div
                                className={`teen33-new-mobile-odd ${player?.gstatus === "SUSPENDED"
                                        ? "teen33-new-mobile-locked"
                                        : ""
                                    }`}
                                onClick={() =>
                                    player?.gstatus !== "SUSPENDED" &&
                                    onSelect(
                                        {
                                            ...player,
                                            otype: "back",
                                        },
                                        data
                                    )
                                }
                            >
                                {player?.gstatus === "SUSPENDED" ? (
                                    <BetLock
                                        content={
                                            <div className="lock-img" />
                                        }
                                    />
                                ) : (
                                    player?.b ?? 0
                                )}
                            </div>


                            {/* LAY */}

                            <div
                                className={`teen33-new-mobile-odd teen33-new-mobile-lay ${player?.gstatus === "SUSPENDED"
                                        ? "teen33-new-mobile-locked"
                                        : ""
                                    }`}
                                onClick={() =>
                                    player?.gstatus !== "SUSPENDED" &&
                                    onSelect(
                                        {
                                            ...player,
                                            otype: "lay",
                                        },
                                        data
                                    )
                                }
                            >
                                {player?.gstatus === "SUSPENDED" ? (
                                    <BetLock
                                        content={
                                            <div className="lock-img" />
                                        }
                                    />
                                ) : (
                                    player?.l ?? 0
                                )}
                            </div>

                        </div>
                    );
                })}

            </div>

        </div>
    );
};

export default TeenInstant3;