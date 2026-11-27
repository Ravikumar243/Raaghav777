"use client";
import React, { useState } from "react";
import "./secure-auth.css";
import CasinoHeader from "@/components/CasinoHeader";
import { Download, ShieldCheck } from "lucide-react";
import { downloadAPK, getGoogleQrCode, getUserDetails, disableTwoFactor } from "@/services/layout";
import { Modal } from "react-bootstrap";
import { showToast } from "@/libs/toast-utilis";
import { useUser } from "@/Context/UserProvider";
// import { FaAndroid } from "react-icons/fa";

const SecureAuthPage = () => {
  const { user: currentUser } = useUser();
  const [activeTab, setActiveTab] = useState("telegram");
  const [password, setPassword] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [userId, setUserId] = useState("");
  const [isQrLoading, setIsQrLoading] =
    useState(false);
  const [isDisabling, setIsDisabling] = useState(false);

  const handleDisableTwoFactor = async () => {
    if (isDisabling) return;
    try {
      setIsDisabling(true);
      const currentUserId = currentUser?._id || userId;
      if (!currentUserId) {
        showToast.error("User ID not found");
        return;
      }
      const res = await disableTwoFactor({
        userId: currentUserId,
        status: false,
      });
      showToast.success(res?.message || "Secure Auth disabled successfully");
    } catch (error) {
      showToast.error(error?.message || "Failed to disable Secure Auth");
    } finally {
      setIsDisabling(false);
    }
  };
  const handleDownload = async () => {
    if (isDownloading) return;

    try {
      setIsDownloading(true);

      const res = await downloadAPK();

      const blob =
        res instanceof Blob
          ? res
          : res?.data;

      const url =
        window.URL.createObjectURL(blob);

      const link =
        document.createElement("a");

      link.href = url;

      link.setAttribute(
        "download",
        "SecureAuth.apk"
      );

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 100);

      showToast.success(
        "APK downloaded successfully"
      );
    } catch (error) {


      showToast.error(
        "Failed to download APK"
      );
    } finally {
      setIsDownloading(false);
    }
  };
  const handleGoogleAuth = async () => {
    try {
      setIsQrLoading(true);

      // get user details
      const user =
        await getUserDetails();

      const userId =
        user?._id;

      if (!userId) {
        showToast.error(
          "User not found"
        );

        return;
      }

      setUserId(userId);

      // get qr
      const res =
        await getGoogleQrCode(
          userId
        );

      if (res?.qrCode) {
        setQrCode(
          res.qrCode
        );

        setShowQrModal(
          true
        );
      } else {
        showToast.error(
          "QR code not found"
        );
      }
    } catch (error) {
      console.log(error);

      showToast.error(
        error?.message ||
        "Failed to load QR"
      );
    } finally {
      setIsQrLoading(
        false
      );
    }
  };
  return (
    <div className="report-page">
      <div className="center-container">
        <div className="card">
          <CasinoHeader
            title="Secure Auth Verification"
            className="card-header report-title-card-header"
          />
          <div className="card-body">
            <div className="container-fluid mt-3 secure-auth">
              <div className="row justify-content-center">
                <div className="col-md-6 text-center">
                  {/* Status */}
                  <div>
                    <span>Secure Auth Verification Status:</span>
                    <button
                      onClick={handleDisableTwoFactor}
                      disabled={isDisabling}
                      className="bg-danger text-white ms-3 border-0 rounded"
                      style={{
                        padding: "4px 10px",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor: isDisabling ? "not-allowed" : "pointer",
                        opacity: isDisabling ? 0.7 : 1,
                      }}
                    >
                      {isDisabling ? "Processing..." : "Disabled"}
                    </button>
                  </div>

                  <div className="mt-1">
                    Please select below option to enable secure auth
                    verification
                  </div>

                  {/* Tabs */}
                  <div className="nav nav-tabs" role="tablist">
                    <div className="nav-item">
                      <button
                        role="tab"
                        className={`nav-link ${activeTab === "mobile" ? "active" : ""
                          }`}
                        onClick={() => setActiveTab("mobile")}
                      >
                        Enable Using Mobile
                      </button>
                    </div>
                    <div className="nav-item">
                      <button
                        role="tab"
                        className={`nav-link ${activeTab === "telegram"
                          ? "active"
                          : ""
                          }`}
                     onClick={() => setActiveTab("telegram")}
                      >
                        {isQrLoading
                          ? "Loading..."
                          : "Enable Using Google Authenticator"}
                      </button>
                    </div>
                  </div>

                  {/* Tab Content */}
                  <div className="tab-content">
                    {/* Mobile Tab */}
                    {activeTab === "mobile" && (
                      <div
                        role="tabpanel"
                        id="secure-auth-tabs-tabpane-1"
                        aria-labelledby="secure-auth-tabs-tab-1"
                        className="fade tab-pane active show"
                      >
                        <div>
                          Please enter below auth code in your 'Secure Auth
                          Verification App'.
                        </div>
                        {/* <div className="verification-code mt-1">497678</div> */}
                        <div className="mt-1">
                          <b>
                            If you haven't downloaded,
                            <br />
                            please download 'Secure Auth Verification App' from
                            below link.
                          </b>
                        </div>
                        <div className="mt-1">
                          Using this app you will receive auth code during login
                          authentication
                        </div>
                        <div className="tw:flex tw:justify-center tw:mt-[3rem]">
                          <button
                            onClick={handleDownload}
                            disabled={isDownloading}
                            className={`
    tw:group
    tw:flex
    tw:items-center
    tw:justify-center
    tw:gap-3
    tw:px-8
    tw:py-4
    tw:rounded-2xl
    tw:text-white
    tw:font-semibold
    tw:text-lg
    tw:transition-all
    tw:duration-300
    tw:relative
    tw:overflow-hidden
    ${isDownloading
                                ? "tw:bg-blue-400 tw:cursor-not-allowed tw:opacity-80"
                                : `
          tw:bg-blue-600
          hover:tw:bg-blue-700
          tw:shadow-xl
          tw:shadow-blue-500/30
          hover:tw:shadow-2xl
          hover:tw:shadow-blue-500/50
          hover:tw:scale-105
          active:tw:scale-95
          tw:cursor-pointer
        `
                              }
  `}
                          >
                            {!isDownloading && (
                              <div className="tw:absolute tw:inset-0 tw:bg-gradient-to-r tw:from-transparent tw:via-white/30 tw:to-transparent tw:-skew-x-12 tw:-translate-x-full tw:group-hover:-translate-x-[200%] tw:transition-transform tw:duration-700" />
                            )}

                            {isDownloading ? (
                              <>
                                <div
                                  className="
          tw:w-6
          tw:h-6
          tw:border-[3px]
          tw:border-white/30
          tw:border-t-white
          tw:rounded-full
          tw:animate-spin
        "
                                />

                                <span className="tw:relative">
                                  Downloading...
                                </span>
                              </>
                            ) : (
                              <>
                                <ShieldCheck
                                  size={24}
                                  className="
          tw:group-hover:rotate-12
          tw:transition-transform
          tw:duration-300
        "
                                />

                                <span className="tw:relative">
                                  Download Secure Auth Verification App
                                </span>

                                <Download
                                  size={24}
                                  className="
          tw:group-hover:translate-x-1
          tw:transition-transform
          tw:duration-300
        "
                                />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                    {activeTab === "telegram" && (
                      <div
                        role="tabpanel"
                        id="secure-auth-tabs-tabpane-2"
                        aria-labelledby="secure-auth-tabs-tab-2"
                        className="fade tab-pane active show"
                      >
                        <div className="tw:text-center tw:mt-4">

                          <div className="tw:mb-3">
                            Click below to enable Google Authenticator
                          </div>

                          <span
                            onClick={handleGoogleAuth}
                            className="
          tw:text-blue-600
          hover:tw:text-blue-800
          tw:underline
          tw:cursor-pointer
          tw:font-semibold
        "
                          >
                            {isQrLoading
                              ? "Loading QR Code..."
                              : "Google Auth Verification"}
                          </span>

                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        show={showQrModal}
        onHide={() => setShowQrModal(false)}
        // onHide={() => {
        //   setShowQrModal(false);

        //   // show OTP only after QR closes
        //   setShowOtpField(true);
        // }}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Google Auth Verification
          </Modal.Title>
        </Modal.Header>

        <Modal.Body
          className="d-flex flex-column align-items-center justify-content-center text-center"
          style={{
            minHeight: "420px",
          }}
        >
          <p className="mb-3">
            Scan QR using Google Authenticator
          </p>

          {qrCode && (
            <img
              src={qrCode}
              alt="Google Auth QR"
              style={{
                width: "260px",
                height: "260px",
                objectFit: "contain",
                display: "block",
                margin: "0 auto",
              }}
            />
          )}

          <button
            className="btn btn-primary mt-4"
            onClick={() => setShowQrModal(false)}
          >
            Close
          </button>
          {/* <button
            className="btn btn-primary mt-4"
            onClick={() => {
              setShowQrModal(false);

              // after closing QR → show OTP
              setShowOtpField(true);
            }}
          >
            Continue
          </button> */}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default SecureAuthPage;
