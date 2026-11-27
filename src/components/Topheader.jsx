import "./TopHeader.css";
import LatestEvents from "./LatestEvents";
import { useUser } from "@/Context/UserProvider";
import { Dropdown } from "react-bootstrap";
import { formatBalance } from "@/libs/utils";
import { showToast } from "@/libs/toast-utilis";
import { Link, useNavigate } from "react-router-dom";
import LoginForm from "@/pages/login/LoginForm";
import React, { useState } from "react";
import CommonModal from "./CommonModal";
import PriceTabs from "./PriceTabs";
import { getButtonList } from "@/services/dashboard";

const Topheader = ({ config, isSlotGamePage }) => {
    const { user, logout } = useUser();
    const navigate = useNavigate();

    const [buttonValueModalShow, setButtonValueModalShow] = useState(false);
    const [buttonList, setButtonList] = useState(null);

    const onSignOut = () => {
        logout();
        showToast.success("Logout Successfully");
        navigate("/");
    };

    const fetchButtonList = async (type = "game") => {
        try {
            const res = await getButtonList(type);

            setButtonList((pre) => ({
                ...pre,
                [type]: res?.data,
            }));
        } catch (error) {
            console.error(error);
        }
    };
    
       const IMG_URL = (import.meta.env.VITE_STORAGE_URL || "").replace(
            /\/+$/,
            ""
        );
    
        const logoUrl = config?.logo
            ? `${IMG_URL}/${String(config.logo).replace(/^\/+/, "")}`
            : "";

    return (
        <div className="login-strip">

            {isSlotGamePage && (
                <div className="slot-logo-section">
                    <img
                        src={logoUrl}
                        alt="Logo"
                        className="slot-logo"
                    />
                </div>
            )}
            {user && (
                <div className="upcoming-fixture-section fixture-section">
                    <div className="fixture-label">
                        Upcoming
                        <br />
                        Fixture
                    </div>

                    <div className="fixture-content">
                        <LatestEvents onlyTicker />
                    </div>
                </div>
            )}


            <div
                className={`announcement-section ${!user ? "guest-announcement" : ""}`}
            >

                <div className="announcement-marquee">
                    {config?.user_announcement && (
                        <marquee scrollAmount="3">
                            {config.user_announcement}
                        </marquee>
                    )}
                </div>

                <div className="announcement-icon">
                    <i className="fas fa-bullhorn"></i>
                </div>

            </div>

            {!user ? (
                <LoginForm
                    compact={true}
                    showDemo={true}
                    showDownload={true}
                    showFooter={false}
                />
            ) : (
                <>

                    <div className="float-right header-right">
                        <div className="wallet-section">

                            <div className="wallet-box">
                                <i className="fas fa-wallet"></i>
                            </div>

                            <div className="pts-box">
                                <div>pts:: {formatBalance(user.balance)}</div>
                                <div>exp: {formatBalance(user.exp)}</div>
                            </div>

                        </div>

                        <Dropdown className="user-section">

                            <Dropdown.Toggle className="user-dropdown">
                                <div className="wallet-box">
                                    <i className="fas fa-user me-2 "></i>
                                </div>


                                <span className="username">
                                    {user.username} <i class="fas fa-chevron-down"></i>
                                </span>

                            </Dropdown.Toggle>

                            <Dropdown.Menu>

                                {config?.online_deposit_withdrawal &&
                                    user?.role === "user" && (
                                        <>
                                            <Dropdown.Item as={Link} to="/withdraw-statement">
                                                Withdraw Statement
                                            </Dropdown.Item>

                                            <Dropdown.Item as={Link} to="/deposit-statement">
                                                Deposit Statement
                                            </Dropdown.Item>
                                        </>
                                    )}

                                <Dropdown.Item as={Link} to="/account-statement">
                                    Account Statement
                                </Dropdown.Item>

                                <Dropdown.Item as={Link} to="/current-bet">
                                    Current Bet
                                </Dropdown.Item>

                                {user?.role === "user" && (
                                    <Dropdown.Item as={Link} to="/activity-log">
                                        Activity Logs
                                    </Dropdown.Item>
                                )}

                                <Dropdown.Item as={Link} to="/casino-results">
                                    Casino Results
                                </Dropdown.Item>

                                <Dropdown.Item
                                    onClick={async () => {
                                        if (!buttonList?.game?.length > 0) {
                                            await fetchButtonList("game");
                                        }

                                        if (!buttonList?.casino?.length > 0) {
                                            await fetchButtonList("casino");
                                        }

                                        setButtonValueModalShow(true);
                                    }}
                                >
                                    Set Button Values
                                </Dropdown.Item>
                                {user?.role === "user" && (
                                    <>
                                        <Dropdown.Item as={Link} to="/secure-auth">
                                            Security Auth Verification
                                        </Dropdown.Item>

                                        <Dropdown.Item as={Link} to="/change-password">
                                            Change Password
                                        </Dropdown.Item>
                                    </>
                                )}

                                <Dropdown.Divider />

                                <Dropdown.Item as="span" onClick={onSignOut}>
                                    Logout
                                </Dropdown.Item>

                            </Dropdown.Menu>

                        </Dropdown>
                    </div>

                </>
            )}

            <CommonModal
                show={buttonValueModalShow}
                onHide={() => setButtonValueModalShow(false)}
                title="Set Button Value"
                size="md"
                className="set-button-value-modal"
            >
                <PriceTabs
                    buttonList={buttonList}
                    fetchButtonList={fetchButtonList}
                    onClose={() => setButtonValueModalShow(false)}
                />
            </CommonModal>

        </div>
    );
};

export default Topheader;