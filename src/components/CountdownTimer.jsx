// import React, { useEffect, useState } from "react";
// import "./CountdownTimer.css";

// const FlipDigit = ({ digit }) => {
//   const [current, setCurrent] = useState(digit);
//   const [previous, setPrevious] = useState(digit);
//   const [animate, setAnimate] = useState(false);

//   useEffect(() => {
//     if (digit === current) return;

//     // Current digit becomes the old digit
//     setPrevious(current);
//     setCurrent(digit);
//     setAnimate(true);

//     const timer = setTimeout(() => {
//       setAnimate(false);
//     }, 300);

//     return () => clearTimeout(timer);
//   }, [digit]);

//   return (
//     <div className="flip-digit">
//       <div className={`flip-track ${animate ? "animate" : ""}`}>

//         {/* NEW digit - comes from TOP */}
//         <span className="flip-number new">
//           {current}
//         </span>

//         {/* OLD digit - moves DOWN */}
//         <span className="flip-number old">
//           {previous}
//         </span>

//       </div>
//     </div>
//   );
// };

// const Flip = ({ value = 0, countdownSeconds = 0, restartKey }) => {
//   const getStartTime = () =>
//     Math.max(0, Math.floor(Number(countdownSeconds || value || 0)));

//   const [remaining, setRemaining] = useState(getStartTime);
//   const [totalTime, setTotalTime] = useState(getStartTime);

//   useEffect(() => {
//     const start = getStartTime();

//     setRemaining(start);
//     setTotalTime(start);

//     if (start <= 0) return;

//     const timer = setInterval(() => {
//       setRemaining((prev) => {
//         if (prev <= 1) {
//           clearInterval(timer);
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [countdownSeconds, value, restartKey]);

//   const progress = totalTime > 0 ? (remaining / totalTime) * 100 : 0;

//   const timerProgress = remaining === 0 ? 100 : progress;

//   const timerColor =
//     remaining >= 5
//       ? "#2fd58a"
//       : remaining === 4
//         ? "#ffb200"
//         : remaining >= 2
//           ? "#ff5b5b"
//           : "#ff2d2d";

//   const tens = Math.floor(remaining / 10);
//   const ones = remaining % 10;

//   return (
//     <div
//       className="video-countdown"
//       style={{
//         "--timer-progress": `${timerProgress}%`,
//         "--timer-color": timerColor,
//       }}
//     >
//       <div className="video-countdown-number">
//         {remaining >= 10 && <FlipDigit digit={tens} />}
//         <FlipDigit digit={ones} />
//       </div>
//     </div>
//   );
// };

// export default Flip;




import React, { useEffect, useState } from "react";
import "@pqina/flip/dist/flip.min.css";
import "./CountdownTimer.css";

const FlipDigit = ({ digit }) => {
  const [current, setCurrent] = useState(digit);
  const [previous, setPrevious] = useState(digit);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (digit === current) return;

    setPrevious(current);
    setCurrent(digit);
    setAnimate(true);

    const timer = setTimeout(() => {
      setAnimate(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [digit, current]);

  return (
    <div className="flip-digit">
      <div className={`flip-track ${animate ? "animate" : ""}`}>
        {/* NEW digit - comes from TOP */}
        <span className="flip-number new">
          {current}
        </span>

        {/* OLD digit - moves DOWN */}
        <span className="flip-number old">
          {previous}
        </span>
      </div>
    </div>
  );
};

const Flip = ({ value = 0, countdownSeconds = 0, restartKey }) => {
  const getStartTime = () =>
    Math.max(
      0,
      Math.floor(Number(countdownSeconds || value || 0))
    );

  const [remaining, setRemaining] = useState(getStartTime);
  const [totalTime, setTotalTime] = useState(getStartTime);

  useEffect(() => {
    const start = getStartTime();

    setRemaining(start);
    setTotalTime(start);

    if (start <= 0) return;

    /*
     * Same countdown behavior as your @pqina/flip logic:
     * - Start immediately with the supplied seconds
     * - Decrease exactly once every second
     * - Stop at 00
     */
    let remainingTime = start;

    const timer = setInterval(() => {
      remainingTime -= 1;

      if (remainingTime <= 0) {
        setRemaining(0);
        clearInterval(timer);
        return;
      }

      setRemaining(remainingTime);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [countdownSeconds, value, restartKey]);

  const progress =
    totalTime > 0 ? (remaining / totalTime) * 100 : 0;

  const timerProgress = remaining === 0 ? 100 : progress;

  const timerColor =
    remaining >= 5
      ? "#2fd58a"
      : remaining === 4
        ? "#ffb200"
        : remaining >= 2
          ? "#ff5b5b"
          : "#ff2d2d";

  const tens = Math.floor(remaining / 10);
  const ones = remaining % 10;

  return (
    <div
      className="video-countdown"
      style={{
        "--timer-progress": `${timerProgress}%`,
        "--timer-color": timerColor,
      }}
    >
      {/* KEEPING YOUR EXISTING DESIGN EXACTLY */}
      <div className="video-countdown-number">
        {remaining >= 10 && <FlipDigit digit={tens} />}
        <FlipDigit digit={ones} />
      </div>
    </div>
  );
};

export default Flip;
