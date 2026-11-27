import React, { useEffect, useState } from "react";
import "./BannerSlider.css";

const banners = [
  "/home-slider/banner1.webp",
  "/home-slider/banner2.webp",
  "/home-slider/banner3.webp",
  "/home-slider/banner4.webp",
  "/home-slider/banner5.webp",
];

const BannerSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === banners.length - 1 ? 0 : prevIndex + 1
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="banner-slider">
      {banners.map((image, index) => {
        let position = "next";

        if (index === currentIndex) {
          position = "active";
        } else if (
          index ===
          (currentIndex - 1 + banners.length) % banners.length
        ) {
          position = "prev";
        }

        return (
          <img
            key={index}
            src={image}
            alt={`Banner ${index + 1}`}
            className={`banner-slide ${position}`}
          />
        );
      })}
    </div>
  );
};

export default BannerSlider;