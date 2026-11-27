import React, { useEffect, useRef, useState } from "react";
import "./Scorecard.css";

const Scorecard = ({ scoreboard }) => {
  const iframeRef = useRef(null);
  const [height, setHeight] = useState(280); // start a bit taller

  useEffect(() => {
    if (!scoreboard) return;

    const onMessage = (event) => {


      let h = null;

      // try every common format these scorecards use
      if (typeof event.data === "number") {
        h = event.data;
      } else if (typeof event.data === "string") {
        const n = parseInt(event.data.replace(/\D/g, ""), 10);
        if (!isNaN(n) && n > 50) h = n;
      } else if (event.data && typeof event.data === "object") {
        h =
          event.data.height ||
          event.data.Height ||
          event.data.frameHeight ||
          event.data.iframeHeight ||
          event.data.h ||
          (event.data.type === "resize" && event.data.height) ||
          (event.data.type === "IFRAME_HEIGHT" && event.data.height);
      }

      if (h && h > 100 && h < 3000) {
        setHeight(Math.ceil(h) + 12); // small buffer
      }
    };

    window.addEventListener("message", onMessage);

    // ask the iframe for height (some providers listen for this)
    const timer = setTimeout(() => {
      try {
        iframeRef.current?.contentWindow?.postMessage(
          { type: "getHeight" },
          "*"
        );
        iframeRef.current?.contentWindow?.postMessage("getHeight", "*");
      } catch (e) {}
    }, 1200);

    return () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(timer);
    };
  }, [scoreboard]);

  if (!scoreboard) return null;

  return (
    <div className="scorecard">
      <iframe
        ref={iframeRef}
        src={scoreboard}
        title="Live Scorecard"
        className="scorecard-iframe"
        style={{ height: `${height}px` }}
        scrolling="no"
        frameBorder="0"
        allow="autoplay"
      />
    </div>
  );
};

export default Scorecard;