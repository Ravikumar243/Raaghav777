import React from "react";

import "./Race20.css";

import { convertLabelToCode, parseCards } from "@/libs/utils";

import BetLock from "./BetLock";



const Race20 = ({ data, onSelect, bookBet, cards: dealtCards }) => {

  if (!data || !data.sub) return null;



  const spotsData = bookBet?.spotsData?.find(
    (item) => String(item?.mid) === String(data?.mid)
  );

  // Use the P&L amount supplied by the API; do not calculate exposure.
  const getBookAmount = (marketItem) => {
    const entry = spotsData?.sdata?.find(
      (spot) => String(spot?.sid) === String(marketItem?.sid)
    );
    return entry?.amount;
  };

  const renderBookAmount = (amount) => {
    if (amount === undefined || amount === null || amount === "") return null;
    return (
      <span className={`market-book ${Number(amount) >= 0 ? "text-success" : "text-danger"}`}>
        {amount}
      </span>
    );
  };



  // markets (betting options) - pehle jaisa

  const cards = data.sub.filter((item) => item.subtype === "race20");

  const fancyBets = data.sub.filter((item) => item.subtype === "race20fancy");

  const winWiths = fancyBets.filter((item) =>

    item.nat.toLowerCase().includes("win with")

  );



  // ✅ ACTUAL dealt cards (VideoStreaming jaisa)

  const openedCards = Array.isArray(dealtCards)

    ? dealtCards.filter((card) => card != 1 && card !== "1")

    : [];



  const totalCards = openedCards.length;



  const totalPoints =

    openedCards.length > 0

      ? parseCards(openedCards.join())?.reduce(

        (sum, card) => sum + card.num,

        0

      ) || 0

      : 0;



  const renderOddsBox = (b, l, gstatus, onSelect) => {

    const isSuspended = gstatus === "SUSPENDED";





    return (

      <>

        {/* BACK */}

        <div

          className={`casino-odds-box back rounded-0 position-relative ${isSuspended ? "race20-locked" : ""

            }`}

          onClick={() => !isSuspended && onSelect("back")}

        >

          {isSuspended && <div className="lock-img" />}



          <span className="casino-odds">{b}</span>

          {/* <span className="casino-volume">10000</span> */}

        </div>



        {/* LAY */}

        <div

          className={`casino-odds-box lay rounded-0 position-relative ${isSuspended ? "race20-locked" : ""

            }`}

          onClick={() => !isSuspended && onSelect("lay")}

        >

          {isSuspended && <div className="lock-img" />}



          <span className="casino-odds">{l}</span>

          {/* <span className="casino-volume">10000</span> */}

        </div>

      </>

    );

  };



  return (

    <>



      <div className="race20-mobile-view">



        {cards?.filter((card) => card != 1)?.length >= 0 && (

          <div className="total-cards-section">



            {/* TOTAL CARDS */}

            <div className="total-cards">

              <span>Total Cards:</span>

              <strong>

                {totalCards}

              </strong>

            </div>



            {/* TOTAL POINTS */}

            <div className="total-points">

              <span>Total Points:</span>

              <strong>

                {totalPoints}

              </strong>

            </div>



          </div>

        )}



        <div className="race20-mobile-cards">

          <div className="race20-mobile-no-yes-header">

            <div></div>

            <div>BACK</div>

            <div>LAY</div>

          </div>



          {cards.map((card, i) => {

            const isSuspended = card?.gstatus === "SUSPENDED";
            const betAmount = getBookAmount(card);

            return (

              <div

                key={i}

                className="race20-mobile-card-row"

              >
                <div className="race20-mobile-card">

                  <img

                    src={`/v91/static/front/img/cards/${convertLabelToCode(

                      card.nat

                    )}.jpg`}

                    alt={convertLabelToCode(card.nat)}

                  />

                  <div className="race20-mobile-card-book">
                    {renderBookAmount(betAmount)}
                  </div>

                </div>

                <div

                  className={`race20-mobile-odds back ${isSuspended ? "race20-mobile-locked" : ""

                    }`}

                  onClick={() =>

                    !isSuspended &&

                    onSelect(

                      {

                        ...card,

                        otype: "back",

                      },

                      data

                    )

                  }

                >

                  {isSuspended && (

                    <div className="lock-img" />

                  )}



                  <span className="casino-odds">

                    {card.b}

                  </span>



                  {/* <span className="casino-volume">

                    10000

                  </span> */}

                </div>


                <div

                  className={`race20-mobile-odds lay ${isSuspended ? "race20-mobile-locked" : ""

                    }`}

                  onClick={() =>

                    !isSuspended &&

                    onSelect(

                      {

                        ...card,

                        otype: "lay",

                      },

                      data

                    )

                  }

                >

                  {isSuspended && (

                    <div className="lock-img" />

                  )}



                  <span className="casino-odds">

                    {card.l}

                  </span>



                  <span className="casino-volume">

                    10000

                  </span>

                </div>





              </div>

            );

          })}



        </div>





        {/* =================================================

          NO / YES

      ================================================= */}

        <div className="race20-mobile-no-yes-header">

          <div></div>

          <div>NO</div>

          <div>YES</div>

        </div>





        {/* =================================================

          TOTAL POINTS / TOTAL CARDS

      ================================================= */}

        <div className="race20-mobile-total-section">



          {fancyBets.slice(0, 2).map((item, index) => {



            const isTotalCards =

              item?.nat === "Total cards";



            const isSuspended =

              item?.gstatus === "SUSPENDED";
            const betAmount = getBookAmount(item);

            return (

              <div

                className="race20-mobile-total-row"

                key={index}

              >



                {/* TITLE */}

                <div className="race20-mobile-total-label">

                  {item.nat}

                </div>





                {/* NO */}

                <div

                  className={`race20-mobile-total-box lay ${isSuspended

                    ? "race20-mobile-locked"

                    : ""

                    }`}

                  onClick={() =>

                    !isSuspended &&

                    onSelect(

                      {

                        ...item,

                        otype: "lay",

                        lbhav: isTotalCards ? 105 : 100,

                      },

                      data

                    )

                  }

                >



                  {isSuspended && (

                    <div className="lock-img" />

                  )}



                  <span className="casino-odds">

                    {item.l}

                  </span>



                  <span className="casino-volume">

                    {isTotalCards ? "105" : "100"}

                  </span>



                </div>





                {/* YES */}

                <div

                  className={`race20-mobile-total-box back ${isSuspended

                    ? "race20-mobile-locked"

                    : ""

                    }`}

                  onClick={() =>

                    !isSuspended &&

                    onSelect(

                      {

                        ...item,

                        otype: "back",

                        bbhav: isTotalCards ? 90 : 100,

                      },

                      data

                    )

                  }

                >



                  {isSuspended && (

                    <div className="lock-img" />

                  )}



                  <span className="casino-odds">

                    {item.b}

                  </span>



                  <span className="casino-volume">

                    {isTotalCards ? "90" : "100"}

                  </span>




                </div>

                <div className="race20-mobile-total-book">
                  {renderBookAmount(betAmount)}
                </div>



              </div>

            );

          })}



        </div>





        {/* =================================================

          WIN WITH

      ================================================= */}

        <div className="race20-mobile-win-section">



          {winWiths.map((item, index) => {



            const isSuspended =

              item?.gstatus === "SUSPENDED";
            const betAmount = getBookAmount(item);

            return (

              <div

                className="race20-mobile-win-item"

                key={index}

              >



                <div className="race20-mobile-win-title">

                  {item.nat}

                </div>



                <div

                  className={`race20-mobile-win-box ${isSuspended

                    ? "race20-mobile-locked"

                    : ""

                    }`}

                  onClick={() =>

                    !isSuspended &&

                    onSelect(

                      {

                        ...item,

                        otype: "back",

                      },

                      data

                    )

                  }

                >



                  {isSuspended && (

                    <div className="lock-img" />

                  )}



                  <span className="casino-odds">

                    {item.b}

                  </span>




                </div>

                <div className="race20-mobile-win-book">
                  {renderBookAmount(betAmount)}
                </div>



              </div>

            );

          })}



        </div>





        {/* =================================================

          BOTTOM CARD HISTORY

      ================================================= */}

        <div className="race20-mobile-history">



          {cards.map((card, index) => (

            <img

              key={index}

              src={`/v91/static/front/img/cards/${convertLabelToCode(

                card.nat

              )}.jpg`}

              alt={convertLabelToCode(card.nat)}

            />

          ))}



        </div>



      </div>





      {/* =====================================================

        DESKTOP VIEW

        KEEP YOUR EXISTING CODE EXACTLY HERE

    ===================================================== */}



      <div className="race-20-main-container">



        {/* YOUR CURRENT DESKTOP JSX - NO CHANGE */}



        <div className="com-casino-table-box ">
          {cards.map((card, i) => {
            const betAmount = getBookAmount(card);
            return (
              <div
                key={card?.sid ?? i}
                className="casino-odd-box-container-race-20"
              >

                <div className="text-center w-100">

                  <img

                    src={`/v91/static/front/img/cards/${convertLabelToCode(

                      card.nat

                    )}.jpg`}

                    className="cards-race"

                    alt={convertLabelToCode(card.nat)}

                  />

                </div>



                {card &&

                  renderOddsBox(

                    card.b,

                    card.l,

                    card.gstatus,

                    (otype) =>

                      onSelect(

                        {

                          ...card,

                          otype: otype,

                        },

                        data

                      )

                  )}
                <div className="race20-card-book">
                  {renderBookAmount(betAmount)}
                </div>
              </div>
            );
          })}
        </div>



        <div className="race20-bottom-section">



          {/* =================================================

      LEFT - TOTAL POINTS / TOTAL CARDS

  ================================================= */}



          <div className="race20-total-section">



            {fancyBets.slice(0, 2).map((item, index) => {



              const isTotalCards = item?.nat === "Total cards";



              const betAmount = getBookAmount(item);



              return (

                <div

                  className="race20-total-row"

                  key={index}

                >



                  {/* TITLE */}

                  <div className="race20-total-title">

                    {item.nat}

                  </div>



                  {/* NO / YES */}

                  <div className="race20-total-markets">



                    {/* NO */}

                    <div className="race20-total-market">



                      <div className="race20-market-label">

                        No

                      </div>



                      <div

                        className={`race20-total-odds race20-lay position-relative ${item?.gstatus === "SUSPENDED" ? "race20-locked" : ""

                          }`}

                        onClick={() =>

                          onSelect(

                            {

                              ...item,

                              otype: "lay",

                              lbhav: isTotalCards ? 105 : 100,

                            },

                            data

                          )

                        }

                      >



                        {item?.gstatus === "SUSPENDED" && (

                          <BetLock

                            content={<div className="lock-img" />}

                          />

                        )}



                        <span className="casino-odds">

                          {item.l}

                        </span>



                        <span className="casino-volume">

                          {isTotalCards ? "105" : "100"}

                        </span>



                      </div>



                    </div>





                    {/* YES */}

                    <div className="race20-total-market">



                      <div className="race20-market-label">

                        Yes

                      </div>



                      <div

                        className={`race20-total-odds race20-back position-relative ${item?.gstatus === "SUSPENDED" ? "race20-locked" : ""

                          }`}

                        onClick={() =>

                          onSelect(

                            {

                              ...item,

                              otype: "back",

                              bbhav: isTotalCards ? 90 : 100,

                            },

                            data

                          )

                        }

                      >



                        {item?.gstatus === "SUSPENDED" && (

                          <BetLock

                            content={<div className="lock-img" />}

                          />

                        )}



                        <span className="casino-odds">

                          {item.b}

                        </span>



                        <span className="casino-volume">

                          {isTotalCards ? "90" : "100"}

                        </span>



                      </div>



                    </div>



                  </div>





                  {/* BOOK */}

                  <div className="race20-total-book">
                    {renderBookAmount(betAmount)}
                  </div>



                </div>

              );

            })}



          </div>





          {/* =================================================

      RIGHT - WIN WITH

  ================================================= */}



          <div className="race20-win-section">



            {winWiths.map((item, index) => {



              const isLastInFirstRow = index === 2;



              const isLastColumn = index === 2 || index === 5;
              const betAmount = getBookAmount(item);

              return (

                <div

                  className={`race20-win-item ${isLastColumn ? "race20-no-right-border" : ""

                    }`}

                  key={index}

                >



                  {/* TITLE */}

                  <div className="race20-win-title">

                    {item.nat}

                  </div>





                  {/* ODDS */}

                  <div

                    className={`race20-win-odds casino-odds-box back position-relative ${item?.gstatus === "SUSPENDED" ? "race20-locked" : ""

                      }`}

                    onClick={() =>

                      onSelect(

                        {

                          ...item,

                          otype: "back",

                        },

                        data

                      )

                    }

                  >



                    {item?.gstatus === "SUSPENDED" && (

                      <BetLock

                        content={<div className="lock-img" />}

                      />

                    )}



                    <span className="casino-odds">

                      {item.b}

                    </span>



                  </div>





                  {/* BOOK */}

                  <div className="race20-win-book">
                    {renderBookAmount(betAmount)}
                  </div>



                </div>

              );

            })}



          </div>



        </div>



      </div>

    </>

  );





};



export default Race20;
