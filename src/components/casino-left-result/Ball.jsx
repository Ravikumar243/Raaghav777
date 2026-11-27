const Ball = ({ cards }) => {
  return (
    cards?.length > 0 &&
    cards
      ?.filter((item) => item != 1)
      ?.map((item, index) => (
        <div className="mt-1" key={index}>
          <img
            className="superover-ball-img"
            src={`/v91/static/front/img/superover/balls/${item?.replace(
              /SS|DD|HH/g,
              ""
            )}.png`}
            alt={`card-${item}`}
          />
        </div>
      ))
  );
};

export default Ball;