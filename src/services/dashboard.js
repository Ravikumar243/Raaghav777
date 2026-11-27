import { apiClient } from "@/http-config/APIClient";
import axios from "axios";

const BASE_URL_SECOND = import.meta.env.VITE_API_API_URL_ENDPOINT;
const BASE_URL_SCORE_BOARD = import.meta.env.VITE_API_SPORTS_VIDEO_STREAMING_URL;
export const getCasinoDataList = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casino/tablelist`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};
export const getActiveGames = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/highlighthomePrivate?etid=${payload?.etid}`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getAllMatch = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/games`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getAllMatchByType = async (gid, type) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/games/${gid}/${type}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};
export const getGamePrivateData = async (payload, isQueryParams = false) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/gamedetailPrivate${isQueryParams ? `?etid=${payload.etid}&gmid=${payload.gmid}` : ""
        }`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    // return res.data[0];
    return res.data.data[0];

  } catch (err) {
    throw err.response?.data;
  }
};

export const getCasinoTabList = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casino/tablist`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;

  } catch (err) {
    throw err.response?.data;
  }
};
export const getGamePrivateRecords = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/gamedataPrivate${`?etid=${payload.etid}&gmid=${payload.gmid}`}`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
      withCredentials: false,
      noAuth: true,
    });
    return res.data.data;
  } catch (err) {
    throw err.response?.data;
  }
};
export const getCasinoGameData = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casino/data2?gType=${payload?.type}`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    console.log(res.data,"responsekldjlkfs")
    return res.data.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getHighlightProductData = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/highlightproduct`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getLastResultData = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casino/lastresults2`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
      noAuth: true,
    });
    return res.data.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getCricketTvData = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/cricketvdata`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getCasinoRules = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casinorules`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};
let currentIPAddr = null;
export async function getCurrentIp() {
  try {
    if (currentIPAddr?.ip) {
      return currentIPAddr;
    }
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    if (!currentIPAddr || currentIPAddr?.ip !== data?.ip) {
      currentIPAddr = data;
    }
    return data;
  } catch (err) {
    console.error("Failed to fetch IP", err);
    return { ip: "0.0.0.0" };
  }
}

export const getGraphicIv = async ({ type }) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casino/launchother/${type}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
      skipSuspend: false,
    });
    return res?.data;

  } catch (err) {
    throw err.response?.data;
  }
};

export const checkGameRequest = async (payload = {}) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/games/check`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getSportDetails = async ({ etid, gmid }) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/sport/${etid}/${gmid}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
      skipSuspend: false,
    });
    return res?.data;

  } catch (err) {
    throw err.response?.data;
  }
};

export const getButtonList = async (type) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/userPerformance/${type}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err.response?.data;
  }
};

export const updateButton = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/userPerformance`,
      method: "PUT",
      data: { button: payload },
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err.response?.data;
  }
};

export const placeBetRequest = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/bet/place`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err.response?.data;
  }
};

export const casinoBetPlaceRequest = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/bet/place/casino`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getPlaceBet = async (gameId, status = false) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/bet?gameId=${gameId}${status ? `&status=${status}` : ""
        }`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getCasinoPlaceBet = async (
  gameId,
  gType,
  status = false,
  isActive = true
) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/bet?marketId=${gameId}&gType=${gType}${status ? `&status=${status}` : ""
        }${isActive ? `&isActive=${isActive}` : ""}`,
      method: "GET",
      encrypt: true,
      decrypt: true,
    });
    console.log("getCasinoPlaceBet tttt", res.data)
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getCasinoRightSideRules = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/casino/rules`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getWorliMatkaData = async (payload) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/front/worlisectiondata`,
      method: "POST",
      data: payload,
      encrypt: true,
      decrypt: true,
    });
    return res.data;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getSoftapiBrands = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/softapi/brands`,
      method: "GET",
      encrypt: false,
      decrypt: false,
      skipSuspend: true
    });
    return res;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getSoftapiGames = async (brandId) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/softapi/games`,
      method: "GET",
      params: { brandId },
      encrypt: false,
      decrypt: false,
    });
    return res;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getFeaturedGames = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/softapi/featuredGames`,
      method: "GET",
      encrypt: false,
      decrypt: false,
      skipSuspend: true
    });


    return res;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getSoftapiGamesUrl = async (gameId) => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/softapi/launch`,
      method: "POST",
      params: { game_uid: gameId },
      encrypt: true,
      decrypt: true,
    });
    return res;
  } catch (err) {
    throw err.response?.data;
  }
};

export const getSportsStream = async (gmid) => {
  const response = await axios.get(
    `${import.meta.env.VITE_SPORTS_STREAM_API}/sports_stream`,
    {
      params: {
        key: import.meta.env.VITE_SPORTS_STREAM_KEY,
        id: gmid,
      },
    }
  );

  return response.data;
};

export const getCasinoStream = async (gmid) => {
  const response = await axios.get(
    `${import.meta.env.VITE_SPORTS_STREAM_API}/casino_stream`,
    {
      params: {
        key: import.meta.env.VITE_SPORTS_STREAM_KEY,
        id: gmid,
      },
    }
  );
  return response.data;
};

export const getSettingsGameList = async () => {
  try {
    const res = await apiClient({
      url: `${BASE_URL_SECOND}/settings/game-list`,
      method: "GET",
      decrypt: true,
      skipSuspend: true,
    });
    return res;
  } catch (err) {
    throw err;
  }
};
