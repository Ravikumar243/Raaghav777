import React from "react";
import "./Teen120.css";

const Teen120 = ({ data, onSelect, bookBet }) => {
  if (!data || !data?.sub) return null;

  const spotsData = bookBet?.spotsData?.find(
    (item) => item?.mid == data?.mid
  );

  // Player -> Tie -> Dealer -> Pair
  const reordered = [
    data.sub[0],
    data.sub.find((item) => item?.nat === "Tie"),
    ...data.sub.filter(
      (item, idx) => idx !== 0 && item?.nat !== "Tie"
    ),
  ].filter(Boolean);

  const getAmount = (item) => {
    const spot = spotsData?.sdata?.find(
      (bet) => String(bet?.sid) === String(item?.sid)
    );

    return spot?.amount ?? spot?.amt ?? 0;
  };

  const renderItem = (item) => {
    const amount = getAmount(item);

    // ONLY suspended condition
    const isSuspended = item?.gstatus === "SUSPENDED";

    const nat = String(item?.nat || "").toLowerCase();

    let boxClass = "teen120-result-box";

    if (nat === "tie") {
      boxClass += " teen120-tie-box";
    } else if (nat === "pair") {
      boxClass += " teen120-pair-box";
    } else if (nat === "player") {
      boxClass += " teen120-player-box";
    } else if (nat === "dealer") {
      boxClass += " teen120-dealer-box";
    }

    // Use the same locked class pattern as baccarat
    if (isSuspended) {
      boxClass += " baccarat-locked";
    }

    return (
      <div
        className={boxClass}
        key={item?.sid}
        onClick={() => {
          if (isSuspended) return; // prevent selection when locked
          onSelect({
            ...item,
            otype: "back",
          });
        }}
      >
        {/* Lock icon – overlay comes from CSS ::before */}
        {isSuspended && <div className="lock-img" />}

        {/* ODDS */}
        <div className="teen120-odds">
          {item?.b || "-"}
        </div>

        {/* NAME */}
        <div className="teen120-name">
          {item?.nat}
        </div>

        {/* BOOK / AMOUNT */}
        {/* BOOK / AMOUNT */}
        <div className="teen120-book">
          {getAmount(item) !== 0 && (
            <span
              className={
                Number(getAmount(item)) >= 0
                  ? "text-success"
                  : "text-danger"
              }
            >
              {getAmount(item)}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className="com-casino-table-box p-1 bg-table-row teen120-container"
      style={{ marginTop: "5px" }}
    >
      <div className="teen120-layout">

        {/* ================================
            PLAYER
        ================================= */}

        {reordered.find(
          (item) =>
            String(item?.nat).toLowerCase() === "player"
        ) &&
          renderItem(
            reordered.find(
              (item) =>
                String(item?.nat).toLowerCase() === "player"
            )
          )}

        {/* ================================
            FALLBACK
        ================================= */}

        {!reordered.find(
          (item) =>
            String(item?.nat).toLowerCase() === "player"
        ) &&
          reordered[0] &&
          renderItem(reordered[0])}

        {/* ================================
            TIE
        ================================= */}

        {reordered.find(
          (item) =>
            String(item?.nat).toLowerCase() === "tie"
        ) &&
          renderItem(
            reordered.find(
              (item) =>
                String(item?.nat).toLowerCase() === "tie"
            )
          )}

        {/* ================================
            DEALER
        ================================= */}

        {reordered.find(
          (item) =>
            String(item?.nat).toLowerCase() === "dealer"
        ) &&
          renderItem(
            reordered.find(
              (item) =>
                String(item?.nat).toLowerCase() === "dealer"
            )
          )}

        {/* ================================
            PAIR / OTHER
        ================================= */}

        {reordered
          .filter((item) => {
            const name = String(item?.nat).toLowerCase();

            return (
              name !== "player" &&
              name !== "tie" &&
              name !== "dealer"
            );
          })
          .map((item) => renderItem(item))}
      </div>
    </div>
  );
};

export default Teen120;