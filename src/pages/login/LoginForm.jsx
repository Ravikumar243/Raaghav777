import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import "./login.css";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { demoLogin, getGoogleQrCode, login, verifyOtp, downloadAPKlogin } from "@/services/layout";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/Context/UserProvider";
import { useDomainConfig } from "@/Context/DomainProvider";
import { encryptPayload, getEnv } from "@/libs/crypto";
import { getWhatsAppNumber, LOCALSTORAGE_KEY } from "@/libs/utils";
import { Modal } from "react-bootstrap";
import { showToast } from "@/libs/toast-utilis";
import { Download } from "lucide-react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import './loginform.css';
// const STORAGE_URL = getEnv("VITE_API_STORAGE");


const STORAGE_URL = "https://sportexchange.online/sport/";
// const STORAGE_URL = `${window.location.origin}/sport/`;

const validationSchema = Yup.object({
    username: Yup.string().trim().required("Username is required"),
    password: Yup.string()
        .required("Password is required")
        .min(6, "Password must be at least 6 characters"),
});
const LoginForm = ({
    compact = false,
    showDemo = true,
    showDownload = true,
    showFooter = true,
    modal = false,
    onLoginSuccess,
    onClose
}) => {
    const route = useNavigate();
    const { user, fetchUser, updateAuth, setIsAcceptRules } = useUser();
    const config = useDomainConfig();

    const [showOtpField, setShowOtpField] = useState(false);
    const [otp, setOtp] = useState("");
    const [loginPayload, setLoginPayload] = useState(null);
    const [userId, setUserId] = useState("");
    const [showQrModal, setShowQrModal] = useState(false);
    const [qrCode, setQrCode] = useState("");
    const [isDownloading, setIsDownloading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    useEffect(() => {
        if (
            !modal &&
            user &&
            (user?.role === "user" || user?.role === "demo")
        ) {
            route("/");
        }
    }, [user, modal, route]);
    // const handleSubmit = async (values, { setSubmitting }) => {
    //   try {
    //     const res = await login(values);


    //     setLoginPayload(values);

    //     // Normal flow → show OTP
    //     setShowOtpField(true);

    //     // Save userId if available
    //     const userId =
    //       res?.data?.userId ||
    //       res?.userId;

    //     if (userId) {
    //       setUserId(userId);
    //     }

    //     showToast.success(
    //       res?.message ||
    //       "Login successful"
    //     );
    //   } catch (error) {

    //     const errorData =
    //       error?.response?.data || error;

    //     const message =
    //       errorData?.message || "";

    //     const userId =
    //       errorData?.data?.userId ||
    //       errorData?.userId;

    //     // 2FA RESPONSE → DON'T OPEN QR
    //     if (
    //       message.toLowerCase().includes("2fa") &&
    //       userId
    //     ) {
    //       setLoginPayload(values);

    //       // Save userId only
    //       setUserId(userId);

    //       // Show OTP section
    //       setShowOtpField(true);

    //       showToast.success(message);

    //       return;
    //     }

    //     showToast.error(
    //       message || "Login failed"
    //     );
    //   } finally {
    //     setSubmitting(false);
    //   }
    // };
    // const handleGoogleAuth = async () => {
    //   try {
    //     const res = await getGoogleQrCode(userId);
    //     if (res?.qrCode) {
    //       setQrCode(res.qrCode);

    //       setShowQrModal(true);
    //     }
    //   } catch (error) {
    //     showToast.error(error?.message);
    //   }
    // };
    // const handleVerifyOtp = async () => {
    //   try {
    //     const res = await verifyOtp({
    //       username: loginPayload?.username,
    //       otp,
    //     });

    //     // if (res?.success) {
    //     const encryptToken = encryptPayload({
    //       accessToken: res?.accessToken,
    //       refreshToken: res?.refreshToken,
    //       user: res?.user,
    //     });

    //     localStorage.setItem(
    //       LOCALSTORAGE_KEY,
    //       encryptToken
    //     );

    //     localStorage.removeItem("seenPopup");
    //     localStorage.removeItem("self-signout");

    //     fetchUser();
    //     updateAuth(true);

    //     if (res?.data?.user?._id && res?.data?.user?.currentToken) {
    //       if (res?.data?.user?.isLogin) {
    //         if (!res?.data?.user?.isAcceptRules) {
    //           setIsAcceptRules(true);
    //         }
    //         route("/");
    //       }
    //       else {
    //         route("/change-password");
    //       }
    //     }


    //     // }
    //   } catch (error) {
    //     showToast.error(error?.message);
    //   }
    // };
    // const createDemoUser = async () => {
    //   try {
    //     const res = await demoLogin();
    //     if (res?.user?._id) {
    //       const encryptToken = encryptPayload({
    //         accessToken: res?.accessToken,
    //         refreshToken: res?.refreshToken,
    //         user: res?.user,
    //       });
    //       localStorage.setItem(LOCALSTORAGE_KEY, encryptToken);
    //       fetchUser();
    //       updateAuth(true);
    //       // await route("/");

    //     }
    //   } catch (error) { }
    // };

    // const showLoginPage = config?.show_login_page;
    // const handleDownload = () => {
    //   const link = document.createElement("a");

    //   link.href =
    //     "https://we.tl/t-Ef2fH4MtjdgAPS91";

    //   link.setAttribute(
    //     "download",
    //     "SecureAuth.apk"
    //   );

    //   link.setAttribute(
    //     "target",
    //     "_blank"
    //   );

    //   document.body.appendChild(link);

    //   link.click();

    //   document.body.removeChild(link);
    // };

    const saveLoginData = (res) => {
        const accessToken =
            res?.accessToken ||
            res?.data?.accessToken;

        const refreshToken =
            res?.refreshToken ||
            res?.data?.refreshToken;

        const loggedUser =
            res?.user ||
            res?.data?.user;

        const sportVal =
            res?.sport !== undefined
                ? res.sport
                : res?.data?.sport;

        const casinoVal =
            res?.casino !== undefined
                ? res.casino
                : res?.data?.casino;

        const encryptToken = encryptPayload({
            accessToken,
            refreshToken,
            user: loggedUser,
            sport: sportVal,
            casino: casinoVal,
        });

        localStorage.setItem(
            LOCALSTORAGE_KEY,
            encryptToken
        );

        localStorage.removeItem("seenPopup");
        localStorage.removeItem("self-signout");

        fetchUser();
        updateAuth(true);

        if (loggedUser?._id) {

            /* =========================
               NORMAL LOGIN
            ========================= */

            if (loggedUser?.isLogin) {
                // User has changed the default password.
                // Now check whether rules have been accepted.

                if (!loggedUser?.isAcceptRules) {
                    setIsAcceptRules(true);
                }

                if (modal) {
                    onLoginSuccess?.();
                    onClose?.();
                    route("/sports");
                    return;
                }

                route("/sports");
            } else {



                if (modal) {
                    onLoginSuccess?.();
                    onClose?.();
                    // route("/change-password");
                    return;
                }

                // route("/change-password");
            }

        } else {

            /* =========================
               NO USER
            ========================= */

            if (modal) {
                onLoginSuccess?.();
                onClose?.();
                return;
            }

            route("/sports");
        }
    };

    const handleSubmit = async (
        values,
        { setSubmitting }
    ) => {
        try {
            const res = await login(values);


            setLoginPayload(values);

            // CONDITION 1 → OTP REQUIRED
            if (
                res?.requiresOtp === true ||
                res?.data?.requiresOtp === true
            ) {
                setShowOtpField(true);

                showToast.success(
                    res?.message ||
                    "Please verify OTP"
                );

                return;
            }

            // CONDITION 2 → DIRECT LOGIN
            saveLoginData(res);

            showToast.success(
                res?.message ||
                "Login successful"
            );
        } catch (error) {

            showToast.error(
                error?.message ||
                error?.response?.data?.message ||
                "Login failed"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleVerifyOtp = async (enteredOtp = otp) => {
        try {
            const res = await verifyOtp({
                username: loginPayload?.username,
                otp: enteredOtp,
            });

            saveLoginData(res);

            showToast.success(
                res?.message ||
                "OTP verified"
            );
        } catch (error) {
            showToast.error(
                error?.message ||
                "OTP verification failed"
            );
        }
    };
    const createDemoUser =
        async () => {
            try {
                const res =
                    await demoLogin();

                if (
                    res?.user?._id
                ) {
                    saveLoginData(res);
                }
            } catch { }
        };

    const showLoginPage =
        config?.show_login_page;

    const handleDownload = async () => {
        if (isDownloading) return;

        try {
            setIsDownloading(true);

            const res = await downloadAPKlogin();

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
    if (compact) {
        return (
            <Formik
                initialValues={{
                    username: "",
                    password: "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ isSubmitting }) => (
                    <Form
                        className="compact-login-form"
                        autoComplete="off"
                    >
                        <div className="compact-field compact-username">
                            <Field
                                name="username"
                                placeholder="Username"
                                className="compact-input"
                            />
                        </div>

                        <div className="compact-field compact-password">
                            <Field
                                name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Password*"
                                className="compact-input"
                            />

                            <button
                                type="button"
                                className="password-eye-btn"
                                onClick={() => setShowPassword((prev) => !prev)}
                            >
                                {showPassword ? <FaEye /> : <FaEyeSlash />}
                            </button>
                        </div>

                        <div className="compact-btn-wrap">
                            <button
                                type="submit"
                                className="compact-btn login-btn"
                                disabled={isSubmitting}
                            >
                                LOGIN
                            </button>
                        </div>

                        <div className="compact-btn-wrap">
                            <button
                                type="button"
                                className="compact-btn demo-btn"
                                onClick={createDemoUser}
                            >
                                DEMO
                            </button>
                        </div>

                        <div className="compact-btn-wrap">
                            <button
                                type="button"
                                className="compact-btn apk-btn"
                                onClick={handleDownload}
                            >
                                APK
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        );
    }



    return (
        <div className="modal-login-wrapper">

            <div className="modal-login-header">
                <span>Login  </span>

                <button
                    type="button"
                    className="modal-login-close"
                    onClick={onClose}
                >
                    ×
                </button>
            </div>

            <div className="modal-login-body">

                <Formik
                    initialValues={{
                        username: "",
                        password: "",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting }) => (
                        <Form
                            autoComplete="off"
                            className="modal-login-form"
                        >

                            {/* Username */}
                            <div className="modal-login-field">
                                <label>Username</label>

                                <Field
                                    name="username"
                                    type="text"
                                    placeholder="Enter Username"
                                    className="modal-login-input"
                                />

                                <ErrorMessage
                                    name="username"
                                    component="p"
                                    className="error-form"
                                />
                            </div>

                            {/* Password */}
                            <div className="modal-login-field">
                                <label>Password</label>

                                <div className="modal-password-wrapper">
                                    <Field
                                        name="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Enter Password"
                                        className="modal-login-input"
                                    />

                                    <button
                                        type="button"
                                        className="modal-password-eye"
                                        onClick={() =>
                                            setShowPassword(
                                                (prev) => !prev
                                            )
                                        }
                                    >
                                        {showPassword ? (
                                            <FaEyeSlash />
                                        ) : (
                                            <FaEye />
                                        )}
                                    </button>
                                </div>

                                <ErrorMessage
                                    name="password"
                                    component="p"
                                    className="error-form"
                                />
                            </div>

                            {/* Terms */}
                            <div className="modal-login-terms">
                                <span className="terms-check">
                                    ✓
                                </span>

                                <span>
                                    I am at least{" "}
                                    <u>18 years</u> of age and I
                                    have read, accept and agree to
                                    the{" "}
                                    <a href="/terms-and-conditions">
                                        Terms and Conditions
                                    </a>
                                    ,{" "}
                                    <a href="/responsible-gaming">
                                        Responsible Gaming
                                    </a>
                                    ,{" "}
                                    <a href="/gamcare">
                                        GamCare
                                    </a>
                                    ,{" "}
                                    <a href="/gambling-therapy">
                                        Gambling Therapy
                                    </a>
                                </span>
                            </div>

                            {/* Login */}
                            <button
                                type="submit"
                                className="modal-login-submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? "Logging in..."
                                    : "Login"}
                            </button>

                            <div className="modal-login-or">
                                <span>or</span>
                            </div>


                            <button
                                type="button"
                                className="modal-demo-button"
                                onClick={createDemoUser}
                            >
                                Request a Demo
                            </button>

                        </Form>
                    )}
                </Formik>

            </div>
        </div>
    );
};

export default LoginForm;
