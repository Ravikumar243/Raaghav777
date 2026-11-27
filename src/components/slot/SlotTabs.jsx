import { useState } from "react";

export default function SlotTabs({ tabs }) {
      const [activeTab, setActiveTab] = useState(tabs[0]);
    return (
        <div className="slot-tabs">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={`slot-tab ${activeTab === tab ? "active" : ""}`}
                    onClick={() => setActiveTab(tab)}
                >
                    <img src={"https://wver.sprintstaticdata.com/v230/static/front/img/casino-tab-icons/slot.png"}  />
                    <span>{tab}</span>
                </button>
            ))}
        </div>
    );
}