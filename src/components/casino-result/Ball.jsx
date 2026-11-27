// import Image from image";

const Ball = ({ resultScore }) => {
  return (
    <div className="ball-container">
      <img
        height={150}
        width={150}
        src="/ball.png"
        alt="ball"
        className="img-fluid"
      />
      <h1>{resultScore}</h1>
    </div>
  );
};  

export default Ball