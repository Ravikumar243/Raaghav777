"use client";

import React, { useRef } from "react";
import "./Tabs.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Tabs = ({ tabs = [], activeTab, onTabClick, className }) => {
  const tabsList = Array.isArray(tabs) ? tabs : [];
  const tabRefs = useRef([]);
  const listRef = useRef(null);

  const handleTabClick = (label, index, eid) => {
    if (onTabClick) {
      onTabClick(label, index, eid);
    }

    const tabEl = tabRefs.current[index];
    const container = listRef.current;

    if (tabEl && container) {
      const offset =
        tabEl.offsetLeft -
        container.offsetLeft -
        container.clientWidth / 2 +
        tabEl.clientWidth / 2;

      container.scrollTo({
        left: offset,
        behavior: "smooth",
      });
    }
  };

  const scrollTabs = (direction) => {
    if (!listRef.current) return;

    listRef.current.scrollBy({
      left: direction === "left" ? -250 : 250,
      behavior: "smooth",
    });
  };

  return (
    <div className={`tabs-wrapper ${className || ""}`}>

      <button
        className="tab-arrow left d-none d-xl-flex"
        onClick={() => scrollTabs("left")}
      >
        <FaChevronLeft />
      </button>

      <ul
        ref={listRef}
        className="nav nav-pills com-tab flex-nowrap"
      >
        {tabsList
          .filter((item) => item?.tab !== false)
          .map((tab, index) => {
            const isCricket =
              tab?.ename?.toLowerCase() === "cricket";

            return (
              <React.Fragment key={tab?.eid || index}>

                {/* NORMAL API TAB */}
                <li
                  className="nav-item"
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                >
                  <a
                    className={`nav-link ${
                      activeTab === tab?.ename
                        ? `active ${tab.ename
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`
                        : ""
                    }`}
                    onClick={() =>
                      handleTabClick(tab?.ename, index, tab?.eid)
                    }
                    role="button"
                  >
                    <div className="tab-content">

                      <div className="tab-icon">
                        <i className={`icon icon-${tab?.eid}`} />
                      </div>

                      <span>{tab?.ename}</span>

                    </div>
                  </a>
                </li>

                {/* VIRTUAL CRICKET */}
                {isCricket && (
                  <li
                    className="nav-item"
                    ref={(el) => {
                      tabRefs.current[index + 1] = el;
                    }}
                  >
                    <a
                      className={`nav-link ${
                        activeTab === "Virtual Cricket"
                          ? "active virtual-cricket"
                          : ""
                      }`}
                      onClick={() =>
                        handleTabClick(
                          "Virtual Cricket",
                          index + 1,
                          "virtual-cricket"
                        )
                      }
                      role="button"
                    >
                      <div className="tab-content">

                        <div className="tab-icon">
                          <i className="icon-998 d-icon" />
                          <span>+</span>
                          <i className="icon-suits d-icon ml-1" />
                        </div>

                        <span>Cricket</span>

                      </div>
                    </a>
                  </li>
                )}

              </React.Fragment>
            );
          })}
      </ul>

      <button
        className="tab-arrow right d-none d-xl-flex"
        onClick={() => scrollTabs("right")}
      >
        <FaChevronRight />
      </button>

    </div>
  );
};

export default Tabs;