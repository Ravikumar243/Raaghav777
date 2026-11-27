import React from "react";
import "./casino-bottom-result.css";
// import Image from image";
const Lucky7 = ({ data, gameType }) => {
  const label = {
    lucky7: ["Winner", "Odd/Even", "Color", "Card", "Line"],
    plucky7: ["Winner", "Odd/Even", "Color", "Card", "Line"],
    tlucky7: ["Winner", "Odd/Even", "Color", "Card", "Line"],
    lucky7eu: ["Winner", "Odd/Even", "Color", "Card", "Line"],
    aaa: ["Winner", "Odd/Even", "Color", "Under/Over", "Card"],
    btable: ["Winner", "Odd", "Dulha Dulhan/Barati", "Color", "Card"],
    btable2: ["Winner", "Odd", "Dulha Dulhan/Barati", "Color", "Card"],
    aaa2: ["Winner", "Odd/Even", "Color", "Under/Over", "Card"],
    cmatch20: ["Run"],
    lucky7eu2: ["Winner", "Odd/Even", "Color", "Card", "Line"],
  };
  const card = data.card; // you can make this a prop if needed
  const result = data.rdesc.split("#");
  return (
    <div>
      {" "}
      <div className="row mt-2">
        <div className="col-md-7 text-center">
          <div className="casino-result-cards">
            <img
              src={`/v91/static/front/img/cards/${card}.jpg`}
              alt={card}
              width={90}
              height={120}
            />
          </div>
        </div>
        <div className="col-md-5">
          <div className="casino-result-desc">
            {result?.map((item, index) => (
              <div className="casino-result-desc-item" key={index}>
                <div>{label?.[gameType]?.[index]}</div>
                <div>{item}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="row mt-2 justify-content-center">
        
      </div>
    </div>
  );
};

export default Lucky7;
