import React, { useEffect, useState, Suspense } from "react";
import CommonModal from "./CommonModal";
import { casinoLastResultComponentMap } from "@/libs/casinoLastResultComponentMap";
import moment from "moment";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { kbcLabel, kbcQuestionText } from "@/libs/utils";
const CasinoBottomResult = ({
  show,
  onHide,
  gameEtId,
  record,
  bets,
  profit,
}) => {

  console.log(bets,"betslsdk")
  const GameConfig = casinoLastResultComponentMap?.[gameEtId];
  const [filter, setFilter] = useState("all");
  const [filteredBets, setFilteredBets] = useState([]);
  const [totalProfit, setTotalProfit] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const [details, setDetails] = useState([]);

  useEffect(() => {
    if (bets?.length > 0) {
      let filtered = bets;

      switch (filter) {
        case "back":
          filtered = bets.filter((b) => b.betType === "back");
          break;
        case "lay":
          filtered = bets.filter((b) => b.betType === "lay");
          break;
        case "delete":
          filtered = bets.filter((b) => b.isActive === false);
          break;
        default:
          filtered = bets;
      }
      const totalProfitCalc = filtered.reduce(
        (sum, b) => sum + (Number(b.profit) || 0),
        0,
      );
      const totalAmountCalc = filtered.reduce(
        (sum, b) => sum + (Number(b.amount) || 0),
        0,
      );
      setTotalProfit(totalProfitCalc);
      setTotalAmount(totalAmountCalc);

      setFilteredBets(filtered);
    } else {
      setTotalProfit(0);
      setTotalAmount(0);

      setFilteredBets([]);
    }
  }, [filter, bets]);

  const [selectedRows, setSelectedRows] = useState([]);
  const headerCheckboxRef = React.useRef(null);

  useEffect(() => {
    setSelectedRows([]);
  }, [filter, bets]);

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate =
        selectedRows.length > 0 && selectedRows.length < filteredBets.length;
    }
  }, [selectedRows, filteredBets]);

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(filteredBets.map((_, idx) => idx));
    } else {
      setSelectedRows([]);
    }
  };

  const toggleRow = (index) => {
    if (selectedRows.includes(index)) {
      setSelectedRows(selectedRows.filter((i) => i !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
    }
  };

  const { displayTotalBets, displayTotalProfit } = React.useMemo(() => {
    if (selectedRows.length > 0) {
      const selectedProfit = selectedRows.reduce(
        (sum, idx) => sum + (Number(filteredBets[idx]?.profit) || 0),
        0,
      );
      return {
        displayTotalBets: selectedRows.length,
        displayTotalProfit: selectedProfit,
      };
    } else {
      return {
        displayTotalBets: filteredBets.length,
        displayTotalProfit: totalProfit,
      };
    }
  }, [selectedRows, filteredBets, totalProfit]);
  const isFancySizeMarket = (item) =>
    ["superover", "superover2", "superover3", "cricketv3", "Mini SuperOver", "5Five Cricket"].includes(item.cType) &&
    ["fancy", "fancy1"].includes(item.gType);

  const showBhavColumn = filteredBets.some((item) =>
    ["Normal", "Over By Over", "Ball By Ball"].includes(item.marketName) ||

    (
      item.gType === "race20" &&
      ["Total cards", "Total points"].includes(item.sectionName)
    ) ||

    (
      item.gType === "mogambo" &&
      item.sectionName === "3 Card Total"
    ) ||

    isFancySizeMarket(item)

  );
  return (
    <CommonModal
      show={show}
      className="casino-result-modal"
      onHide={onHide}
      title={`${record?.t1?.ename ?? ""} Result`}
      size="xl"
    >
      <div className="casino-result-round-id">
        {record?.t1?.rid && (
          <span>
            <b>Round Id: </b> {record?.t1?.rid}
          </span>
        )}
        {record?.t1?.mtime && (
          <span>
            <b>Match Time: </b>
            {moment(record?.t1?.mtime, "MM/DD/YYYY h:mm:ss A").format(
              "DD/MM/YYYY HH:mm:ss",
            )} (UTC+05:30)
          </span>
        )}
      </div>

      {GameConfig && (
        <div className="casino-result-modal">
          <Suspense
            fallback={<div className="text-center p-3">Loading results...</div>}
          >
            <GameConfig.component
              data={record?.t1}
              gameType={gameEtId}
              bets={bets}
              {...GameConfig?.extraProps}
            />
          </Suspense>
        </div>
      )}

      {bets?.length > 0 ? (
        <>
          <div className="bet-filter-table">
            <div className="row mt-4 justify-content-between align-items-center text-light">

              {/* Filters */}
              <div className="col-md-6 mb-2 mb-md-0">
                <div className="d-flex align-items-center flex-wrap gap-2">

                  <div className="form-check form-check-inline mb-0">
                    <input
                      type="radio"
                      className="form-check-input"
                      id="all"
                      name="filter"
                      value="all"
                      checked={filter === "all"}
                      onChange={(e) => setFilter(e.target.value)}
                    />
                    <label className="form-check-label small" htmlFor="all">
                      All
                    </label>
                  </div>

                  <div className="form-check form-check-inline mb-0">
                    <input
                      type="radio"
                      className="form-check-input"
                      id="back"
                      name="filter"
                      value="back"
                      checked={filter === "back"}
                      onChange={(e) => setFilter(e.target.value)}
                    />
                    <label className="form-check-label small" htmlFor="back">
                      Back
                    </label>
                  </div>

                  <div className="form-check form-check-inline mb-0">
                    <input
                      type="radio"
                      className="form-check-input"
                      id="lay"
                      name="filter"
                      value="lay"
                      checked={filter === "lay"}
                      onChange={(e) => setFilter(e.target.value)}
                    />
                    <label className="form-check-label small" htmlFor="lay">
                      Lay
                    </label>
                  </div>

                  <div className="form-check form-check-inline mb-0">
                    <input
                      type="radio"
                      className="form-check-input"
                      id="delete"
                      name="filter"
                      value="delete"
                      checked={filter === "delete"}
                      onChange={(e) => setFilter(e.target.value)}
                    />
                    <label className="form-check-label small" htmlFor="delete">
                      Deleted
                    </label>
                  </div>

                </div>
              </div>

              {/* Total */}
              <div className="col-md-6 text-md-end text-light small">
                <span className="me-3">
                  Total Bets: <span className="fw-normal">{displayTotalBets}</span>
                </span>

                <span>
                  Total Amount:{" "}
                  <span
                    className={
                      displayTotalProfit > 0
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    {displayTotalProfit?.toFixed(2)}
                  </span>
                </span>
              </div>
            </div>
            <div className="table-responsive mt-2 bet-table-wrapper">
              <table className="table table-dark table-bordered table-sm align-middle text-nowrap mb-0 bet-history-table">
                <thead>
                  <tr className="table-success text-dark">
                    {gameEtId === "kbc" && <th></th>}

                    <th>
                      <div className="d-flex align-items-center gap-2">
                        {/* <input
                          type="checkbox"
                          className="form-check-input"
                          ref={headerCheckboxRef}
                          onChange={toggleSelectAll}
                          checked={
                            selectedRows.length === filteredBets.length &&
                            filteredBets.length > 0
                          }
                        /> */}
                        <span>Nation</span>
                      </div>
                    </th>

                    <th>Rate</th>

                    {showBhavColumn && <th className="text-end">Bhav</th>}

                    <th>Amount</th>
                    <th>Profit/Loss</th>
                    <th>Date</th>
                    <th>Ip Address</th>
                    <th>Browser Details</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBets.length > 0 ? (
                    filteredBets.map((item, index) => {
                      let selected;

                      try {
                        selected = item?.selected
                          ? JSON.parse(item.selected)
                          : null;
                      } catch {
                        selected = item?.selected;
                      }

                      const isLay = item.betType?.toLowerCase() === "lay";

                      return (
                        <React.Fragment key={index}>
                          <tr className={isLay ? "bet-row-lay" : "bet-row-back"}>
                            {gameEtId === "kbc" && (
                              <td
                                onClick={() =>
                                  setDetails((prev) =>
                                    prev.includes(index)
                                      ? prev.filter((i) => i !== index)
                                      : [...prev, index]
                                  )
                                }
                              >
                                <span
                                  title="Toggle Row Expanded"
                                  style={{ cursor: "pointer" }}
                                >
                                  {details.includes(index) ? "👇" : "👉"}
                                </span>
                              </td>
                            )}

                            {/* Nation with checkbox */}
                            <td className="nation-cell">
                              <div className="d-flex align-items-center gap-3">
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  checked={selectedRows.includes(index)}
                                  onChange={() => toggleRow(index)}
                                />

                                <span>{item.sectionName}</span>
                              </div>
                            </td>

                            <td className="text-start">{item.uRate}</td>

                            {showBhavColumn && (
                              <td className="text-start">
                                {(
                                  ["Normal", "Over By Over", "Ball By Ball"].includes(
                                    item.marketName
                                  ) || isFancySizeMarket(item)
                                )
                                  ? item.size
                                  : (
                                    item.gType === "race20" &&
                                    ["Total cards", "Total points"].includes(
                                      item.sectionName
                                    )
                                  ) ||
                                    (
                                      item.gType === "mogambo" &&
                                      item.sectionName === "3 Card Total"
                                    )
                                    ? item.bhav
                                    : "-"}
                              </td>
                            )}

                            <td className="text-start">{item.amount}</td>

                            <td
                              className={`text-start ${item.profit > 0 ? "text-success" : "text-danger"
                                }`}
                            >
                              {item.profit}
                            </td>

                            <td>
                              {moment(item.createdAt).format("DD/MM/YYYY HH:mm:ss")}UTC+05:30
                            </td>

                            <td
                              className={
                                item.betType === "lay" ? "bg-pink" : "bg-info"
                              }
                            >
                              {item.ip}
                            </td>

                            <td className="cursor-pointer text-start">
                              <OverlayTrigger
                                key={index}
                                placement="top"
                                overlay={
                                  <Tooltip
                                    id={`tooltip-${index}`}
                                    className="text-start"
                                  >
                                    {item.browserDetails}
                                  </Tooltip>
                                }
                              >
                                <span className="text-start">Detail</span>
                              </OverlayTrigger>
                            </td>
                          </tr>

                          {details.includes(index) && gameEtId === "kbc" && (
                            <tr>
                              <td
                                colSpan={
                                  6 +
                                  (showBhavColumn ? 1 : 0) +
                                  (gameEtId === "kbc" ? 1 : 0)
                                }
                              >
                                <div className="kbc-result-box mt-3">
                                  {selected &&
                                    Object.keys(selected).length > 0 &&
                                    Object.keys(selected)
                                      .filter((key) => key !== "bt")
                                      .sort(
                                        (a, b) =>
                                          selected[a]?.sid - selected[b]?.sid
                                      )
                                      .map((val, i) => (
                                        <div className="casino-box-row" key={i}>
                                          <div className="question-name">
                                            <b>
                                              {`[Q${i + 1}] ${kbcQuestionText?.[val]}`}
                                            </b>
                                          </div>

                                          <div className="answer-name false">
                                            {selected?.[val]?.nat}
                                          </div>
                                        </div>
                                      ))}

                                  {selected && selected?.bt > 0 && (
                                    <div className="casino-box-row">
                                      <div className="kbchf">
                                        <div className="kbc-result-box-half">
                                          {kbcLabel[selected?.bt]}
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={
                          6 +
                          (showBhavColumn ? 1 : 0) +
                          (gameEtId === "kbc" ? 1 : 0)
                        }
                        className="text-center"
                      >
                        No results found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </CommonModal>
  );
};

export default CasinoBottomResult;
