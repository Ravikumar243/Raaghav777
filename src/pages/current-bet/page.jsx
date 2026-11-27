"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
} from "react";

import "./current-bet.css";

import CasinoHeader from "@/components/CasinoHeader";
import CustomPagination from "@/components/CustomPagination";

import { Form } from "react-bootstrap";

import { getAllBets } from "@/services/layout";
import moment from "moment";
import { sport } from "@/libs/utils";


const CurrentBet = () => {

  const [searchTerm, setSearchTerm] = useState("");

  const [bets, setBets] = useState([]);

  const [filterType, setFilterType] = useState("all");

  const [selectGameType, setSelectGameType] = useState("game");

  const [showEntries, setShowEntries] = useState(10);

  const [currentPage, setCurrentPage] = useState(1);

  const [selectedRows, setSelectedRows] = useState([]);

  const [totalServerBets, setTotalServerBets] = useState(0);

  const [totalServerAmount, setTotalServerAmount] = useState(0);

  const headerCheckboxRef = useRef(null);

  const [debouncedSearch, setDebouncedSearch] = useState(searchTerm);


  /* =====================================================
     SEARCH DEBOUNCE
  ===================================================== */

  useEffect(() => {

    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => clearTimeout(handler);

  }, [searchTerm]);


  /* =====================================================
     FETCH CURRENT BETS
  ===================================================== */

  const fetchCurrentBet = async () => {

    try {

      const response = await getAllBets({
        type: selectGameType,
        page: currentPage,
        limit: showEntries,
        search: debouncedSearch,
        filter: filterType,
      });

      const data = response?.bets ?? response ?? [];

      setBets(data);

      setTotalServerBets(
        response?.totalRecords ??
        (Array.isArray(response)
          ? response.length
          : data.length) ??
        0
      );

      setTotalServerAmount(
        response?.totalAmount ?? 0
      );

    } catch (error) {

      console.error(
        "Error fetching bets:",
        error
      );

      setBets([]);

      setTotalServerBets(0);

      setTotalServerAmount(0);

    }

  };


  /* =====================================================
     FILTER CHANGE
  ===================================================== */

  useEffect(() => {

    if (currentPage === 1) {

      fetchCurrentBet();

    } else {

      setCurrentPage(1);

    }

    setSelectedRows([]);

  }, [
    showEntries,
    filterType,
    selectGameType,
    debouncedSearch,
  ]);


  /* =====================================================
     PAGE CHANGE
  ===================================================== */

  useEffect(() => {

    fetchCurrentBet();

    setSelectedRows([]);

  }, [currentPage]);


  /* =====================================================
     INDETERMINATE CHECKBOX
  ===================================================== */

  useEffect(() => {

    if (headerCheckboxRef.current) {

      headerCheckboxRef.current.indeterminate =
        selectedRows.length > 0 &&
        selectedRows.length < bets.length;

    }

  }, [selectedRows, bets]);


  /* =====================================================
     TOTALS
  ===================================================== */

  const {
    displayTotalBets,
    displayTotalAmount,
  } = useMemo(() => {

    if (selectedRows.length > 0) {

      const selectedBets = bets.filter(
        (bet) =>
          selectedRows.includes(bet._id)
      );

      const selectedAmount =
        selectedBets.reduce(
          (sum, bet) =>
            sum + (bet.amount || 0),
          0
        );

      return {
        displayTotalBets:
          selectedRows.length,

        displayTotalAmount:
          selectedAmount,
      };

    }

    return {
      displayTotalBets:
        totalServerBets,

      displayTotalAmount:
        totalServerAmount,
    };

  }, [
    selectedRows,
    bets,
    totalServerBets,
    totalServerAmount,
  ]);


  /* =====================================================
     PAGINATION
  ===================================================== */

  const totalBets = totalServerBets;

  const totalPages = useMemo(() => {

    return (
      Math.ceil(
        totalBets / showEntries
      ) || 1
    );

  }, [totalBets, showEntries]);


  /* =====================================================
     SELECT ALL
  ===================================================== */

  const toggleSelectAll = (e) => {

    if (e.target.checked) {

      setSelectedRows(
        bets.map((bet) => bet._id)
      );

    } else {

      setSelectedRows([]);

    }

  };


  /* =====================================================
     SELECT INDIVIDUAL ROW
  ===================================================== */

  const toggleRow = (id) => {

    if (selectedRows.includes(id)) {

      setSelectedRows(
        selectedRows.filter(
          (item) => item !== id
        )
      );

    } else {

      setSelectedRows([
        ...selectedRows,
        id,
      ]);

    }

  };


  /* =====================================================
     BET BACKGROUND
  ===================================================== */

  const getBetClass = (item) => {

    return item?.betType === "lay"
      ? "bg-pink"
      : "bg-info";

  };


  return (

    <div className="report-page">

      <div className="center-container">

        <div className="card">

          {/* =================================================
              HEADER
          ================================================= */}

          <CasinoHeader
            title="Current Bets"
            className="card-header report-title-card-header"
            rightContent={
              <div className="report-search-box">

                <input
                  type="search"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(
                      e.target.value
                    )
                  }
                />

                <i className="fas fa-search"></i>

              </div>
            }
          />


          <div className="card-body">

            {/* =================================================
                SPORTS / CASINO
            ================================================= */}

            <CasinoForm
              selectGameType={
                selectGameType
              }
              setSelectGameType={
                setSelectGameType
              }
              setBets={setBets}
            />


            {/* =================================================
                CONTROLS
            ================================================= */}

            <CasinoControls
              filterType={filterType}
              setFilterType={
                setFilterType
              }
              totalBets={
                displayTotalBets
              }
              totalAmount={
                displayTotalAmount
              }
              showEntries={
                showEntries
              }
              setShowEntries={
                setShowEntries
              }
            />


            {/* =================================================
                DIV BASED TABLE
            ================================================= */}

            <div className="mt-2 report-table-responsive">

              <div
                className={`report-table-box ${selectGameType === "game"
                  ? "sports-table"
                  : "casino-table"
                  }`}
              >

                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="report-table-header">

                  {selectGameType === "game" && (
                    <div className="report-table-cell sports-column">
                      Sports
                    </div>
                  )}


                  <div className="report-table-cell event-column">
                    Event Name
                  </div>


                  {selectGameType === "game" && (
                    <div className="report-table-cell market-column">
                      Market Name
                    </div>
                  )}


                  <div className="report-table-cell nation-column">
                    Nation
                  </div>


                  <div className="report-table-cell rate-column text-end">
                    User Rate
                  </div>


                  <div className="report-table-cell amount-column text-end">
                    Amount
                  </div>


                  <div className="report-table-cell date-column">
                    Place Date
                  </div>


                  <div className="report-table-cell action-column">

                    <input
                      type="checkbox"
                      ref={headerCheckboxRef}
                      onChange={
                        toggleSelectAll
                      }
                      checked={
                        selectedRows.length ===
                        bets.length &&
                        bets.length > 0
                      }
                    />

                  </div>

                </div>


                {/* =================================================
                    BODY
                ================================================= */}

                <div className="report-table-body">

                  {bets.length > 0 ? (

                    bets.map(
                      (item, index) => (

                        <div
                          className="report-table-row"
                          key={
                            item._id ||
                            index
                          }
                        >

                          {/* SPORTS */}

                          {selectGameType ===
                            "game" && (

                              <div
                                className={`report-table-cell sports-column text-capitalize ${getBetClass(
                                  item
                                )}`}
                              >

                                {
                                  sport?.[
                                  item?.etid
                                  ]
                                }

                              </div>

                            )}


                          {/* EVENT NAME */}

                          <div
                            className={`report-table-cell event-column ${getBetClass(
                              item
                            )}`}
                          >

                            {selectGameType ===
                              "game"
                              ? item?.eventName
                              : item?.gType}

                          </div>


                          {/* MARKET NAME */}

                          {selectGameType ===
                            "game" && (

                              <div
                                className={`report-table-cell market-column ${getBetClass(
                                  item
                                )}`}
                              >

                                {
                                  item?.marketName
                                }

                              </div>

                            )}


                          {/* NATION */}

                          <div
                            className={`report-table-cell nation-column ${getBetClass(
                              item
                            )}`}
                          >

                            {item?.sectionName}

                            {item?.marketName ===
                              "Normal" &&
                              item?.size
                              ? ` / ${item.size}`
                              : ""}

                          </div>


                          {/* USER RATE */}

                          <div
                            className={`report-table-cell rate-column text-end ${getBetClass(
                              item
                            )}`}
                          >

                            {item?.uRate}

                          </div>


                          {/* AMOUNT */}

                          <div
                            className={`report-table-cell amount-column text-end ${getBetClass(
                              item
                            )}`}
                          >

                            {item?.amount}

                          </div>


                          {/* PLACE DATE */}

                          <div
                            className={`report-table-cell date-column ${getBetClass(
                              item
                            )}`}
                          >

                            {item?.createdAt
                              ? moment(
                                item.createdAt
                              ).format(
                                "DD/MM/YYYY HH:mm:ss"
                              )
                              : "-"}

                          </div>


                          {/* CHECKBOX */}

                          <div
                            className={`report-table-cell action-column ${getBetClass(
                              item
                            )}`}
                          >

                            <input
                              type="checkbox"
                              checked={selectedRows.includes(
                                item._id
                              )}
                              onChange={() =>
                                toggleRow(
                                  item._id
                                )
                              }
                            />

                          </div>

                        </div>

                      )

                    )

                  ) : (

                    <div className="report-no-record">

                      No results found

                    </div>

                  )}

                </div>

              </div>

            </div>


    

            {/* <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mt-2">

              <small className="text-muted">

                {totalBets === 0

                  ? "Showing 0 to 0 of 0 entries"

                  : `Showing ${(currentPage - 1) *
                  showEntries +
                  1
                  } to ${Math.min(
                    currentPage *
                    showEntries,
                    totalBets
                  )} of ${totalBets} entries`}

              </small>


              <CustomPagination
                currentPage={
                  currentPage
                }
                totalPages={
                  totalPages
                }
                onPageChange={
                  setCurrentPage
                }
              />

            </div> */}

          </div>

        </div>

      </div>

    </div>

  );
};


/* =========================================================
   SPORTS / CASINO TABS
========================================================= */

const CasinoForm = ({
  selectGameType,
  setSelectGameType,
  setBets,
}) => {

  return (

    <div className="game-type-tabs">

      <button
        type="button"
        className={
          selectGameType === "game"
            ? "active"
            : ""
        }
        onClick={() => {

          setBets([]);

          setSelectGameType(
            "game"
          );

        }}
      >

        Sports

      </button>


      <button
        type="button"
        className={
          selectGameType ===
            "casino"
            ? "active"
            : ""
        }
        onClick={() => {

          setBets([]);

          setSelectGameType(
            "casino"
          );

        }}
      >

        Casino

      </button>

    </div>

  );

};


/* =========================================================
   CONTROLS
========================================================= */

const CasinoControls = ({
  filterType,
  setFilterType,
  totalBets,
  totalAmount,
  showEntries,
  setShowEntries,
}) => {

  return (

    <div className="row row10 mt-2 justify-content-between align-items-center">


      {/* SHOW ENTRIES */}

      <div className="col-lg-2 col-5">

        <div className="input-group mb-2">

          <span className="me-2 align-self-center">
            Show
          </span>

          <select
            className="form-select"
            value={showEntries}
            onChange={(e) =>
              setShowEntries(
                Number(
                  e.target.value
                )
              )
            }
          >

            {[10, 20, 30, 40, 50].map(
              (num) => (

                <option
                  key={num}
                  value={num}
                >
                  {num}
                </option>

              )
            )}

          </select>

          <span className="ms-2 align-self-center">
            Entries
          </span>

        </div>

      </div>


      {/* ALL / BACK / LAY */}

      <div className="col-lg-4 col-md-6 col-7 text-center">

        <Form.Check
          inline
          type="radio"
          id="filter-all"
          name="betFilter"
          label="All"
          checked={
            filterType === "all"
          }
          onChange={(e) =>
            e.target.checked &&
            setFilterType("all")
          }
          className="cursor-pointer"
        />


        <Form.Check
          inline
          type="radio"
          id="filter-back"
          name="betFilter"
          label="Back"
          checked={
            filterType === "back"
          }
          onChange={(e) =>
            e.target.checked &&
            setFilterType("back")
          }
          className="cursor-pointer"
        />


        <Form.Check
          inline
          type="radio"
          id="filter-lay"
          name="betFilter"
          label="Lay"
          checked={
            filterType === "lay"
          }
          onChange={(e) =>
            e.target.checked &&
            setFilterType("lay")
          }
          className="cursor-pointer"
        />

      </div>


      {/* TOTALS */}

      <div className="col-lg-3 col-md-6 col-6 text-center">

        <div className="total-bets">

          <div className="total-bet">
            Total Bets:

            <span className="ms-2">
              {totalBets}
            </span>
          </div>



          <div className="total-amount">
            Total Amount:
            <span
              className={`${totalAmount > 0
                ? "text-success"
                : "text-danger"
                } ms-2`}
            >
              {totalAmount}
            </span>
          </div>

        </div>

      </div>


      {/* EMPTY COLUMN */}

      <div className="col-lg-2 col-6"></div>

    </div>

  );

};


export default CurrentBet;