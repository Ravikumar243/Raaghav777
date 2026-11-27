"use client";

import React, { useState } from "react";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { FiEye, FiEyeOff } from "react-icons/fi";
import CommonModal from "@/components/CommonModal";
import { changePassword } from "@/services/layout";
import { showToast } from "@/libs/toast-utilis";
import "../pages/change-password/change-password.css";
import { useUser } from "@/Context/UserProvider";

const validationSchema = Yup.object({
  oldPassword: Yup.string().required("Current password is required"),
  newPassword: Yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
    .required("Confirm Password is required"),
});

const FirstLoginChangePasswordModal = () => {
  const {
    showFirstLoginPasswordModal,
    setShowFirstLoginPasswordModal,
    fetchUser,
  } = useUser();

  const [showPasswords, setShowPasswords] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const togglePassword = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await changePassword(values);

      showToast.success("Password changed successfully ✅");
      resetForm();
      setShowFirstLoginPasswordModal(false);
      await fetchUser();
    } catch (error) {
      showToast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to change password"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderPasswordField = (name, label, placeholder) => (
    <div className="password-field-group">
      <label className="password-field-label" htmlFor={name}>
        {label}
      </label>

      <div className="password-input-wrapper">
        <Field
          id={name}
          name={name}
          type={showPasswords[name] ? "text" : "password"}
          placeholder={placeholder}
          className="form-control password-input"
          autoComplete="new-password"
        />

        <button
          type="button"
          className="password-visibility-btn"
          onClick={() => togglePassword(name)}
          aria-label={showPasswords[name] ? "Hide password" : "Show password"}
        >
          {showPasswords[name] ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>

      <ErrorMessage
        name={name}
        component="small"
        className="text-danger password-error"
      />
    </div>
  );

  return (
    <CommonModal
      show={showFirstLoginPasswordModal}
      onHide={() => setShowFirstLoginPasswordModal(false)}
      title="Login"
      centered
      backdrop="static"
      keyboard={false}
      size="md"
      className="first-login-password-modal"
    >
      <div className="change-password-modal-body">
        <h4 className="change-password-heading">Change Password</h4>

        <Formik
          initialValues={{
            oldPassword: "",
            newPassword: "",
            confirmPassword: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form autoComplete="off">
              {renderPasswordField(
                "oldPassword",
                "Old Password",
                ""
              )}

              {renderPasswordField(
                "newPassword",
                "New Password",
                ""
              )}

              {renderPasswordField(
                "confirmPassword",
                "Confirm Password",
                ""
              )}

              <button
                type="submit"
                className="change-password-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Updating..." : "Change Password"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </CommonModal>
  );
};

export default FirstLoginChangePasswordModal;