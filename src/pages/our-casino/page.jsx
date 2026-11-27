import { useEffect, useState } from "react";
import CasinoListItem from "@/components/CasinoListItem";
import { getCasinoDataList } from "@/services/dashboard";
import { getLocalStorage } from "@/libs/utils";
import { useUser } from "@/Context/UserProvider";
import { getTabList } from "@/services/layout";
import { PROVIDER_GAMES } from "./providerGames";

import './page.css';
import CasinoSidebar from "./casinoSidebar";
import { CASINO_GAME_IMAGES } from "./casinoGames";
import CasinoCategorySlider from "./CasinoCategorySlider";
import { CASINO_GAME_CATEGORIES } from "./casino-game-categories";

const STORAGE_URL = "https://sportexchange.online/sport/";

const providerList = [
  {
    id: 35,
    name: "OUR CASINO",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/4.png",
  },
  {
    id: 36,
    name: "OUR VIP CASINO",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/45.png",
  },
  {
    id: 37,
    name: "OUR PREMIUM CASINO",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/52.png",
  },
  {
    id: 38,
    name: "OUR VIRTUAL",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/19.png",
  },
  {
    id: 39,
    name: "CREEDROOMZ",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/24.png",
  },
  {
    id: 40,
    name: "EVOLUTION",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/5.png",
  },
  {
    id: 41,
    name: "EZUGI",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/1.png",
  },
  {
    id: 42,
    name: "COCKFIGHT",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/6.png",
  },
  {
    id: 43,
    name: "RED CARAT",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/42.png",
  },
  {
    id: 44,
    name: "JACKTOP",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/43.png",
  },
  {
    id: 45,
    name: "HOLI",
    image: "https://wver.sprintstaticdata.com/v239/static/front/img/icons/holi.png",
  },
];

const PROVIDER_GAME_IDS = {
  "OUR VIP CASINO": [
    


  ],

  "OUR PREMIUM CASINO": [
    "plucky7",
    "pteen",
    "pteen20",
    "pbaccarat",
    "pdt20",
    "pdt6",
    "pcard32",
    "plucky7"
  ],

  "OUR VIRTUAL": [
    "vlucky7",
    "vdtl20",
    "vtrio",
    "vteenmuf",
    "vaaa",
    "vbtable",
    "vdt6",
    "vteen",
    "vteen20",
  ],
};


const OurCasino = () => {
  const { user, casino } = useUser();
  const showCasino = casino !== false;

  const [casinoData, setCasinoData] = useState([]);
  const [tabList, setTabList] = useState([]);

  const [selectedProvider, setSelectedProvider] = useState(providerList[0]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchValue, setSearchValue] = useState("");





  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const auth = getLocalStorage();
      const loginUser = auth?.user;

      const payload = {
        gmid: 35,
        ismob: 1,
      };

      if (loginUser?.parent) {
        payload.parent = loginUser.parent;
      }

      // Call both APIs together
      const [casinoRes, tabRes] = await Promise.all([
        getCasinoDataList(payload),
        getTabList(payload),
      ]);

      setCasinoData(casinoRes?.t1 || []);
      setTabList(tabRes?.data || tabRes?.t1 || []);
    } catch (err) {
      console.error(err);
    }
  };





  let filteredCasinoData = [...casinoData];

  const goal2Index = filteredCasinoData.findIndex(
    (game) => game.gname?.trim().toLowerCase() === "goal 2"
  );


  if (goal2Index !== -1) {
    const [goal2Game] = filteredCasinoData.splice(goal2Index, 1);
    filteredCasinoData.unshift(goal2Game);
  }

  const providerGameIds = PROVIDER_GAME_IDS[selectedProvider.name];

  if (providerGameIds) {
    // VIP / PREMIUM / VIRTUAL
    filteredCasinoData = filteredCasinoData.filter((game) =>
      providerGameIds.includes(game.gmid)
    );
  } else if (selectedProvider.name === "OUR CASINO") {
    // Remove VIP + PREMIUM + VIRTUAL games from OUR CASINO
    const restrictedGameIds = Object.values(PROVIDER_GAME_IDS).flat();

    filteredCasinoData = filteredCasinoData.filter(
      (game) => !restrictedGameIds.includes(game.gmid)
    );
  }

  /* CATEGORY FILTER */
  if (selectedCategory !== "all") {
    const categoryGames = CASINO_GAME_CATEGORIES[selectedCategory] || [];

    filteredCasinoData = filteredCasinoData.filter((game) =>
      categoryGames.some(
        (gameName) =>
          game.gname?.trim().toLowerCase() ===
          gameName.trim().toLowerCase()
      )
    );
  }


  if (searchValue.trim()) {
    filteredCasinoData = filteredCasinoData.filter((game) =>
      game.gname
        ?.toLowerCase()
        .includes(searchValue.trim().toLowerCase())
    );
  }

  return (
    <div className="casino-page">
      <div className="casino-fancy-title">PROVIDERS</div>
      <CasinoSidebar
        providers={providerList}
        selectedProvider={selectedProvider.id}
        onProviderChange={setSelectedProvider}
      />

      <div className="home-page-casino-list">
        <CasinoCategorySlider
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />
        <div className="casino-list mt-2">
          {showCasino &&
            filteredCasinoData.map((game, index) => (
              <CasinoListItem
                key={index}
                name={game?.gname}
                image={
                  CASINO_GAME_IMAGES[game.gmid]
                    ? CASINO_GAME_IMAGES[game.gmid]
                    : game?.imgUrl
                      ? `${STORAGE_URL}${game.imgUrl}`
                      : `/casino-icons/lc/${game.imgpath}`
                }
                link={`/casino/${game?.gmid}`}
                isLock={!user?.role?.length}
                errorMessage="Please login to access!"
              />
            ))}
        </div>
      </div>
    </div>


  );
};

export default OurCasino;