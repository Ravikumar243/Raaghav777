
import React, { useState, useEffect } from "react";
import "./Worli.css";
import { getWorliMatkaData } from "@/services/dashboard";
import BetLock from "./BetLock";

const Worli2 = ({ data, gameEtId, onSelect }) => {
  const [selected, setSelected] = useState(null);
  const [gameData, setGameData] = useState(null);

  const fetchApi = async () => {
    try {
      const res = await getWorliMatkaData({
        sid: 1,
        gType: "worli2",
      });

      const tableData = res?.data?.Table?.[0];

      console.log("WORLI TABLE DATA:", tableData);

      setGameData(tableData || null);
      setSelected(null);

    } catch (error) {
      console.error("Worli2 API Error:", error);
    }
  };

  useEffect(() => {
    fetchApi();
  }, []);

  const item =
    data?.sub?.find((t) => String(t.sid) === "1") ||
    data?.sub?.[0];

  // Common betting handler
  const handleBet = (label, odds, value) => {
    if (item?.gstatus === "SUSPENDED" || !item) return;

    const selectedData = {
      value: [value],
      clear: () => setSelected(null),
    };

    setSelected(selectedData);

    onSelect(
      {
        ...item,
        otype: "back",
        nat: label,
        b: odds,
      },
      data,
      null,
      selectedData
    );
  };

  const isSelected = (value) =>
    selected?.value?.includes(value);

  return (
    <div className="worli-table position-relative">

      {item?.gstatus === "SUSPENDED" && (
        <div className="worli-suspended-overlay">
          <BetLock content={<div className="lock-img" />} />
        </div>
      )}

      <div className="worlibox">

        {/* LEFT SIDE - SINGLE */}
        <div className="worli-left">

          <div className="worli-box-title">
            <b>{gameData?.single || 9}</b>
          </div>

          <div className="worli-box-row">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className={`${isSelected(n) ? "selected" : ""
                  } worli-odd-box back`}
                onClick={() =>
                  handleBet(`${n} Single`, gameData?.single, n)
                }
              >
                <span className="worli-odd">{n}</span>
              </div>
            ))}
          </div>

          <div className="worli-box-row">
            {[6, 7, 8, 9, 0].map((n) => (
              <div
                key={n}
                className={`${isSelected(n) ? "selected" : ""
                  } worli-odd-box back`}
                onClick={() =>
                  handleBet(`${n} Single`, gameData?.single, n)
                }
              >
                <span className="worli-odd">{n}</span>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT SIDE - MULTI */}
        <div className="worli-right">

          <div className="worli-box-title">
            <b>{gameData?.multi || 9}</b>
          </div>

          <div className="worli-box-row">

            {/* LINE 1 */}
            <div
              className={`${isSelected("Line 1") ? "selected" : ""
                } worli-odd-box back`}
              onClick={() =>
                handleBet("Line 1", gameData?.multi, "Line 1")
              }
            >
              <span className="worli-odd">Line 1</span>
              <span className="d-block">1|2|3|4|5</span>
            </div>

            {/* ODD */}
            <div
              className={`${isSelected("ODD") ? "selected" : ""
                } worli-odd-box back`}
              onClick={() =>
                handleBet("ODD", gameData?.multi, "ODD")
              }
            >
              <span className="worli-odd">ODD</span>
              <span className="d-block">1|3|5|7|9</span>
            </div>

          </div>

          <div className="worli-box-row">

            {/* LINE 2 */}
            <div
              className={`${isSelected("Line 2") ? "selected" : ""
                } worli-odd-box back`}
              onClick={() =>
                handleBet("Line 2", gameData?.multi, "Line 2")
              }
            >
              <span className="worli-odd">Line 2</span>
              <span className="d-block">6|7|8|9|0</span>
            </div>

            {/* EVEN */}
            <div
              className={`${isSelected("EVEN") ? "selected" : ""
                } worli-odd-box back`}
              onClick={() =>
                handleBet("EVEN", gameData?.multi, "EVEN")
              }
            >
              <span className="worli-odd">EVEN</span>
              <span className="d-block">2|4|6|8|0</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Worli2;
