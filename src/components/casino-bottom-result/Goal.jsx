import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const Goal = ({ data }) => {
  if (!data) return null; 

  const [player, action] = data.rdesc.split("#");

  return (
    <div className="row mt-2">
      <div className="text-center">
        <div className="goal-result cricket20ballresult">
          <img
            src="/v91/static/front/img/balls/soccer-ball.png"
            alt="Soccer Ball"
            width={100}
            height={100}
          />
          <span>
            {action} by {player}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Goal;
