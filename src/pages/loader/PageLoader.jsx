
import React, { useEffect, useState } from "react";
import "./PageLoader.css";



const balls = [
  // 1. Purple segmented ball

    // 2. Soccer ball - dark center pentagon with white panels
  <svg key="football" viewBox="0 0 100 100" className="ball">
    <defs>
      <clipPath id="footballClip">
        <circle cx="50" cy="50" r="44.8" />
      </clipPath>
    </defs>

    <circle cx="50" cy="50" r="46" fill="#414a80" />

    <g
      clipPath="url(#footballClip)"
      stroke="#414a80"
      strokeWidth="0.5"
      strokeLinejoin="round"
    >
      {/* Center dark pentagon */}
      <path
        d="M50 33.5 L67.1 45.9 L60.6 66.1 L39.4 66.1 L32.9 45.9 Z"
        fill="#414a80"
      />

      {/* Bottom panel */}
      <path
        d="M39.5 68.5 L60.5 68.5 L70 80 L64 93.5 L36 93.5 L30 80 Z"
        fill="#f0f0ff"
      />

      {/* Left lower panel */}
      <path
        d="M30.6 46.8 L37.1 66.7 L29.1 79.3 L14.4 77.8 L5.7 51.2 L16.7 41.3 Z"
        fill="#f0f0ff"
      />

      {/* Top left panel */}
      <path
        d="M48.5 31.6 L31.5 43.9 L17.1 40.2 L14 25.8 L36.6 9.3 L49.4 16.7 Z"
        fill="#f0f0ff"
      />

      {/* Top right panel */}
      <path
        d="M68.5 43.9 L51.5 31.6 L50.6 16.7 L63.4 9.3 L86 25.8 L82.9 40.2 Z"
        fill="#f0f0ff"
      />

      {/* Right lower panel */}
      <path
        d="M62.9 66.7 L69.4 46.8 L83.3 41.3 L94.3 51.2 L85.6 77.8 L70.9 79.3 Z"
        fill="#f0f0ff"
      />
    </g>
  </svg>,
  
  <svg key="segmented" viewBox="0 0 100 100" className="ball">
    <defs>
      <clipPath id="segmentedClip">
        <circle cx="50" cy="50" r="47" />
      </clipPath>
    </defs>

    <circle cx="50" cy="50" r="47" fill="#414a80" />

    <g clipPath="url(#segmentedClip)">
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x="45.5"
          y="5"
          width="9"
          height="10"
          fill="#f0f0ff"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
    </g>
  </svg>,




  // 3. Purple tennis ball with curved white seams
  <svg key="tennis" viewBox="0 0 100 100" className="ball">
    <defs>
      <clipPath id="tennisClip">
        <circle cx="50" cy="50" r="47" />
      </clipPath>
    </defs>

    <circle cx="50" cy="50" r="47" fill="#414a80" />

    <g
      clipPath="url(#tennisClip)"
      fill="none"
      stroke="#f0f0ff"
      strokeWidth="5.5"
      strokeLinecap="round"
    >
      {/* Upper curved seam */}
      <path d="M-5 4 C17 17 25 35 43 34 C58 33 69 15 105 -8" />

      {/* Lower curved seam */}
      <path d="M45 105 C38 84 39 70 53 60 C68 49 83 41 105 27" />
    </g>
  </svg>,

  // 4. Purple baseball with curved white stitches
  <svg key="baseball" viewBox="0 0 100 100" className="ball">
    <defs>
      <clipPath id="baseballClip">
        <circle cx="50" cy="50" r="47" />
      </clipPath>
    </defs>

    <circle cx="50" cy="50" r="47" fill="#414a80" />

    <g clipPath="url(#baseballClip)">

      {/* Left curved stitching */}
      <path
        d="M-5 10 C20 18 39 46 36 75 C35 91 25 103 18 110"
        fill="none"
        stroke="#f0f0ff"
        strokeWidth="3.8"
        strokeDasharray="2.5 3.2"
        strokeLinecap="square"
      />

      {/* Right curved stitching */}
      <path
        d="M69 -5 C53 19 60 43 77 62 C89 75 102 80 110 83"
        fill="none"
        stroke="#f0f0ff"
        strokeWidth="3.8"
        strokeDasharray="2.5 3.2"
        strokeLinecap="square"
      />

    </g>
  </svg>,
];



const PageLoader = () => {
  const [ballIndex, setBallIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBallIndex((prev) => (prev + 1) % balls.length);
    }, 900);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-loader">
      <div className="ball-wrapper">
        {balls[ballIndex]}
      </div>

      <div className="shadow" />
    </div>
  );
};

export default PageLoader;
