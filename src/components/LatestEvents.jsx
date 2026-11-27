import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./LatestEvents.css";
import { getLatestEventList } from "@/services/layout";
import { MdOutlineSportsCricket } from "react-icons/md";
import { IoMdFootball } from "react-icons/io";
import AviatorLogo from "../assets/aviator.svg";
import { useUser } from "@/Context/UserProvider";

const eventIconMap = {
  1: IoMdFootball,
  4: MdOutlineSportsCricket,
};

// const LatestEventItem = ({ text, icon: Icon, href }) => (
//   <div className="latest-event-item">
//     <Link className="blink_me" to={href}>
//       {Icon && <Icon className="me-1" size={18} />}
//       <span>{text}</span>
//     </Link>
//   </div>
// );
const LatestEventItem = ({ text, icon, href }) => (
  <div className="latest-event-item">
    <Link className="blink_me" to={href}>
      <i className={`d-icon me-1 icon-${icon}`} />
      <span>{text}</span>
    </Link>
  </div>
);



export const MenuTabs = () => {
  return (
    <ul className="nav nav-tabs d-xl-none menu-tabs menu-tabs-casino">
      <li className="nav-item">
        <Link
          to="/casino-list/crash"
          className="nav-link active p-0 d-flex align-items-center "
          aria-current="page"
        >
          <img
            src={AviatorLogo}
            alt="Aviator"
            className="aviator-icon"
          />
          <span>Crash</span>
        </Link>
      </li>
      <li className="nav-item">
        <Link to="/" className="nav-link active p-0" aria-current="page">
          Lottery
        </Link>
      </li>
      <li className="nav-item">
        <Link to="/sports" className="nav-link active p-0" aria-current="page">
          Exchange
        </Link>
      </li>
      <li className="nav-item">
        <Link to="/our-casino" className="nav-link p-0 live-casino-text">
          Live   <br className="mobile-break" /> Casino
        </Link>
      </li>
      {/* <li className="nav-item">
        <Link to="/" className="nav-link p-0">
          Live Casino
        </Link>
      </li> */}
      <li className="nav-item">
        <Link to="/" className="nav-link p-0">
          Slots
        </Link>
      </li>
      <li className="nav-item">
        <Link to="/" className="nav-link p-0">
          Fantasy <br/> Games
        </Link>
      </li>
    </ul>
  );
};
const LatestEvents = ({ onlyTicker = false }) => {
  const { sport } = useUser();
  const showSport = sport !== false;
  const [eventList, setEventList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (eventList.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % eventList.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [eventList]);
  const fetchLatestEvents = async () => {
    try {
      const response = await getLatestEventList();

      const updatedEvents = response?.map((item) => ({
        ...item,
        gameIcon: eventIconMap[item.etid],
      }));


      setEventList(updatedEvents);
    } catch (error) {
      console.error("Failed to fetch latest events:", error);
    }
  };

  useEffect(() => {
    fetchLatestEvents();
  }, []);

  if (!showSport) return null;

  if (!showSport) return null;

  if (onlyTicker) {
    return (
      <div className="latest-event-mobile latest-event-sidebar">
        {eventList.length > 0 && (
          <LatestEventItem
           key={currentIndex}
            text={eventList[currentIndex].name}
            href={`/game-details/${eventList[currentIndex].sportId}/${eventList[currentIndex].id}`}
            icon={eventList[currentIndex].sportId}
          />
        )}
      </div>
    );
  }

  return (
    <>
      <div className="latest-event">

        <div className="latest-event-mobile">
          {eventList.length > 0 && (
            <LatestEventItem
              text={eventList[currentIndex].name}
              href={`/game-details/${eventList[currentIndex].sportId}/${eventList[currentIndex].id}`}
              icon={eventList[currentIndex].sportId}
            />
          )}
        </div>
      </div>

      <MenuTabs />
    </>
  );
};

export default LatestEvents;
