import { useState } from "react";

import BannerSlider from "@/components/BannerSlider";
import GameTopStrip from "@/components/GameTopStrip";
import LatestEvents from "@/components/LatestEvents";
import SportsTabs from "@/components/SportsTabs";
import { useUser } from "@/Context/UserProvider";

function Dashboard() {
  const { user, sport } = useUser();

  const [showActivities, setShowActivities] = useState(false);

  return (
    <div className="home-page main-home-page">
      <div className="center-container">

        {user && <GameTopStrip />}
        {!showActivities && (
          <div
            className="current-activities-toggle"
            onClick={() => setShowActivities(true)}
          >
            <span><i className="fas fa-arrow-down" /> Current Activities</span>
          </div>
        )}

        {/* MOBILE BANNER AFTER CLICK */}
        {showActivities && (
          <div className="mobile-activities-banner">
            <BannerSlider />
          </div>
        )}

        {/* DESKTOP BANNER */}
        <div className="desktop-banner-slider">
          <BannerSlider />
        </div>

        <LatestEvents />
        <SportsTabs />

      </div>
    </div>
  );
}

export default Dashboard;