import React, { createContext, useContext, useState } from "react";

const SportSelectionContext = createContext(null);

export const SportSelectionProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState("Cricket");
  const [activeEtid, setActiveEtid] = useState(4);

  return (
    <SportSelectionContext.Provider
      value={{
        activeTab,
        setActiveTab,
        activeEtid,
        setActiveEtid,
      }}
    >
      {children}
    </SportSelectionContext.Provider>
  );
};

export const useSportSelection = () => {
  const context = useContext(SportSelectionContext);

  if (!context) {
    throw new Error(
      "useSportSelection must be used inside SportSelectionProvider"
    );
  }

  return context;
};