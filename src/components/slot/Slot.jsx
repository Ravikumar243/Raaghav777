import SlotSidebar from "./SlotSidebar";
import SlotTabs from "./SlotTabs";
import SlotGameGrid from "./SlotGameGrid";

import "./slot.css";
import { games, providers, tabs } from "./slotData";

export default function Slot() {
  return (
    <div className="slot-page">
      <SlotSidebar providers={providers} />

      <div className="slot-content">
        <SlotTabs tabs={tabs} />
        <SlotGameGrid games={games} />
      </div>
    </div>
  );
}