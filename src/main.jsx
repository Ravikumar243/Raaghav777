import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { UserProvider } from "./Context/UserProvider";
import FirstLoginChangePasswordModal from "./components/FirstLoginChangePasswordModal";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <UserProvider>
      <App />
      <FirstLoginChangePasswordModal />
    </UserProvider>
  </BrowserRouter>
);
