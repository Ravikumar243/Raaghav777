import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import { getAllList, getTreeList } from "@/services/layout";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { useDomainConfig } from "@/Context/DomainProvider";
import { useUser } from "@/Context/UserProvider";
import { Alert, AlertHeading } from "react-bootstrap";
import Topheader from "./Topheader";
import { Button, Modal } from "react-bootstrap";
import RightSidebarCasino from "./RightSidebarCasino";
import { getCasinoDataList } from "@/services/dashboard";
import { getLocalStorage } from "@/libs/utils";
import { getFeaturedGames, getSoftapiGamesUrl } from "@/services/dashboard";
import { showToast } from "@/libs/toast-utilis";
import CasinoGameSidebar from "@/pages/our-casino/CasinoGameSidebar";
import { SportSelectionProvider } from "@/Context/SportSelectionContext";
import MobileCasinoSlider from "./MobileCasinoSlider";

function AppLayout({ children }) {
  const location = useLocation();
  const route = useNavigate();
  const { user, sport } = useUser();
  const domainConfig = useDomainConfig();
  const pathname = location.pathname;
  const [treeList, setTreeList] = useState(null);
  const [showSidebarMobile, setShowSidebarMobile] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [gameURL, setGameURL] = useState(null);
  const [showLiveTv, setShowLiveTv] = useState(false);
  const [tvName, setTvName] = useState("");


  const [featuredGames, setFeaturedGames] = useState([]);
  const [selectedCasinoCategory, setSelectedCasinoCategory] = useState("all");

  const isSlotGamePage = pathname === "/slots-game";
  const isCasinoGamePage = pathname.startsWith("/casino/");

  const hideSidebarRoutes = [
    "/slots-game",
    "/account-statement",
    "/current-bet",
    "/our-casino",
    "/casino-results",
    "/fantasy"
  ];



  const hideSidebar = hideSidebarRoutes.includes(pathname);

  const fetchTreeData = async () => {
    try {
      const response = await getTreeList();

      const t1 = Array.isArray(response?.t1) ? response.t1 : [];

      const sortedData = [...t1].sort((a, b) => a.oid - b.oid);

      setTreeList(sortedData);

    } catch (error) {
      console.error("Tree API Error =>", error);
    }
  };

  const handleGameLaunch = async (gameId, gameName) => {
    try {
      if (user?.role === "demo") {
        showToast.error(
          "Sorry for inconvenience! USE Real ID to play all these games."
        );
        return;
      }

      setTvName(gameName);

      const res = await getSoftapiGamesUrl(gameId);

      const launchUrl = res?.data?.url || res?.data || res?.url;

      if (launchUrl) {
        setGameURL(launchUrl);
        setShowLiveTv(true);
      } else {
        showToast.error("Failed to launch game.");
      }
    } catch (error) {
      showToast.error(error?.message || "Error launching game");
    }
  };

  useEffect(() => {
    if (pathname !== "/login" || (pathname === "/" && domainConfig?.show_login_page)) {
      fetchTreeData();
      // fetchAllListData();
    }
  }, [pathname, domainConfig]);

  // const showLoginPage = !user && pathname === "/" && domainConfig?.show_login_page;
  const showLoginPage = false;

  useEffect(() => {
    if (!user && pathname !== "/login" && pathname !== "/" && domainConfig?.show_login_page) {
      route("/");
    }
  }, [user]);


  const isLoginPage =
    //  showLoginPage ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/payment-imps") ||
    pathname.startsWith("/payment-upi") ||
    pathname.startsWith("/payment-processing");

  const isHomePage = pathname === "/sports";
  const isPublicCasinoHome = pathname === "/";

  const showSidebar =
    !isLoginPage && (pathname === "/sports" || sport !== false);

  const hasLeftSidebar =
    showSidebar &&
    !hideSidebar &&
    !isCasinoGamePage

  //  const showSidebar =
  //   !isLoginPage &&
  //   sport !== false &&
  //   !isCasinoGamePage;
  // const hasLeftSidebar = showSidebar && !hideSidebar;




  const fetchFeaturedGames = async () => {
    try {
      const res = await getFeaturedGames();
      setFeaturedGames(res?.data?.games || []);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchFeaturedGames();

    const timer = setInterval(fetchFeaturedGames, 30000);

    return () => clearInterval(timer);
  }, []);


  if (isPublicCasinoHome) {
    return (
      <SportSelectionProvider>
        <div className="public-casino-home-layout">
          {children}
        </div>
      </SportSelectionProvider>
    );
  }

  return (
    <SportSelectionProvider>
      <>
        {pathname !== "/404" ? (
          <>
            {!isLoginPage && <Header onMenuClick={() => setShowSidebarMobile(true)} />}
            {!isLoginPage && !hideSidebar && (
              <div className="mobile-top-bar">

                <div className="mobile-left">

                  <button
                    className="mobile-menu-btn"
                    onClick={() => setShowSidebarMobile(true)}
                  >
                    <i className="fas fa-bars"></i>
                  </button>

                  <img
                    src={domainConfig?.logo
                      ? `https://sportexchange.online/sport/${domainConfig.logo}`
                      : "/logonew.png"}
                    className="mobile-logo"
                    alt=""
                  />

                </div>

                {!user && (
                  <button
                    className="mobile-login-btn"
                    onClick={() => setShowLoginModal(true)}
                  >
                    LOGIN
                  </button>
                )}

              </div>
            )}
            <div
              className={`main-container ${(isLoginPage || !hasLeftSidebar) ? "m-0" : ""
                }`}
            >

              {isCasinoGamePage ? (
                <div className="casino-game-sidebar-wrapper">
                  <CasinoGameSidebar
                    selectedCategory={selectedCasinoCategory}
                    onCategoryChange={setSelectedCasinoCategory}
                  />
                </div>
              ) : (
                hasLeftSidebar && (
                  <Sidebar
                    treeList={treeList}
                    allList={[]}
                    isMobileOpen={showSidebarMobile}
                    onClose={() => setShowSidebarMobile(false)}
                  />
                )
              )}

              <div className="content-wrapper">

                {!isLoginPage && (
                  <div className="desktop-top-header">
                    <Topheader
                      config={domainConfig}
                      isSlotGamePage={hideSidebar}
                    />
                  </div>
                )}



                <div className="content-body">

                  <div
                    className={`center-main-container ${(isLoginPage || !hasLeftSidebar)
                      ? "w-100 d-block p-0 m-0 full-width-layout"
                      : ""
                      }`}
                  >

                    {showLiveTv && gameURL && (
                      <div style={{ width: "100%", marginBottom: "15px" }}>
                        <div
                          style={{
                            background: "#055781",
                            color: "#fff",
                            padding: "10px 15px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <span>Live Game : {tvName}</span>

                          <button
                            onClick={() => setShowLiveTv(false)}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "#fff",
                              fontSize: "22px",
                              cursor: "pointer",
                            }}
                          >
                            ×
                          </button>
                        </div>

                        <iframe
                          src={gameURL}
                          style={{
                            width: "100%",
                            height: "80vh",
                            border: "none",
                          }}
                        />
                      </div>
                    )}

                    {children}

                    {!isLoginPage && isHomePage && (
                      <>
                        {/* New casino games slider */}
                        <MobileCasinoSlider />

                        {/* Your existing featured casino section */}
                        <div className="mobile-casino-slider">
                          <RightSidebarCasino
                            featuredGames={featuredGames}
                            handleGameLaunch={handleGameLaunch}
                            mobile
                          />
                        </div>
                      </>
                    )}
                    {!isLoginPage && <Footer />}
                  </div>

                  {!isLoginPage && isHomePage && (
                    <div className="right-main-container desktop-casino-sidebar">
                      <RightSidebarCasino
                        featuredGames={featuredGames}
                        handleGameLaunch={handleGameLaunch}
                      />
                    </div>
                  )}



                </div>

              </div>

            </div>

          </>
        ) : (

          children
        )}

        <Modal
          show={showLoginModal}
          onHide={() => setShowLoginModal(false)}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Login</Modal.Title>
          </Modal.Header>

          <Modal.Body>

            <Topheader />

          </Modal.Body>

        </Modal>
      </>
    </SportSelectionProvider>
  );
}

export default AppLayout;