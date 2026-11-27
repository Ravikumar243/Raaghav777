

const Goal = ({ resultScore }) => {
  return (
    <div className="goal-container">
      <img
        height={200}
        width={200}
        src={`/v91/static/front/img/balls/soccer-ball.png`}
        alt="soccer-ball"
        className="img-fluid"
      />
      <h1 style={{color: "#000", fontSize:'14px', fontWeight:"600"}}>{resultScore} </h1>
    </div>
  );
};

export default Goal;
