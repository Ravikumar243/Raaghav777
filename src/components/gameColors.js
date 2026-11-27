// gameColors.js

export const GAME_COLORS = {
  cricket: "#27357d",
  "virtual cricket": "#581AB4",
  football: "#11b67a",
  tennis: "#ff8b17",
  "table tennis": "#1d1d1d",
  "table t": "#1d1d1d",
  "table-t": "#1d1d1d",
  "mixed martial arts": "#6b4ca5",
  "mixed-martial-arts": "#6b4ca5",
  mma: "#6b4ca5",
  golf: "#16804b",
  boxing: "#8b3a3a",
  "horse racing": "#7d5529",
  "greyhound racing": "#5f5f5f",
  politics: "#6d3fc7",
};

export const getGameColor = (name) => {
  const key = name?.trim().toLowerCase();

  return GAME_COLORS[key] || "#293139";
};