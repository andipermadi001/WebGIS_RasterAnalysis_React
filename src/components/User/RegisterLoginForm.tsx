"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import CustomInput from "./CustomInput";
import { useFormRegister } from "../../api/useFormRegister";
import "../../css/loader.css";

import {
  closeButton,
  formStyle,
  overlay,
  popupBox,
  submitButton,
  tabButton,
  tabs,
} from "../ReactStyleCss/PopupLoginStyle";

interface LoginPopupProps {
  onClose: () => void;
}

export default function LoginPopup({ onClose }: LoginPopupProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  const {
    registerForm,
    loginForm,
    handleRegisterUser,
    handleLoginUser,
    showPassword,
    setShowPassword,
    showRepeatPassword,
    setShowRepeatPassword,
    errorMessage,
    isLoading,
  } = useFormRegister();

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        style={overlay}
        onClick={onClose}
      >
        <motion.div
          key="popup"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5, type: "spring" }}
          style={popupBox}
          layout
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button style={closeButton} onClick={onClose}>
            ✖
          </button>

          {/* Tabs */}
          <div style={tabs}>
            <button
              style={{
                ...tabButton,
                borderBottom:
                  activeTab === "login" ? "2px solid dodgerblue" : "none",
                color: activeTab === "login" ? "dodgerblue" : "#555",
              }}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              style={{
                ...tabButton,
                borderBottom:
                  activeTab === "register" ? "2px solid dodgerblue" : "none",
                color: activeTab === "register" ? "dodgerblue" : "#555",
              }}
              onClick={() => setActiveTab("register")}
            >
              Register
            </button>
          </div>

          {/* Content */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              overflow: "hidden",
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === "login" ? (
                <motion.div
                  key="login"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 50, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  layout
                >
                  {/* FORM LOGIN */}

                  <form
                    style={formStyle}
                    onSubmit={loginForm.handleSubmit((values) =>
                      handleLoginUser(values, onClose)
                    )}
                  >
                    <CustomInput
                      label="Username"
                      type="text"
                      placeholder="Enter username"
                      {...loginForm.register("username")}
                    />

                    <CustomInput
                      label="Password"
                      type="password"
                      placeholder="Enter password"
                      {...loginForm.register("password")}
                    />

                    <button type="submit" style={submitButton}>
                      {isLoading ? "Loading..." : "Login"}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="register"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  layout
                >
                  {/* FORM REGISTER */}

                  <form
                    style={formStyle}
                    onSubmit={registerForm.handleSubmit((values) => {
                      handleRegisterUser(values, onClose);
                    })}
                  >
                    <CustomInput
                      label="Username"
                      type="text"
                      placeholder="Enter username"
                      {...registerForm.register("username")}
                    />
                    <span style={{ color: "red" }}>
                      {registerForm.formState.errors.username?.message}
                    </span>

                    <CustomInput
                      label="Email"
                      type="email"
                      placeholder="Enter email"
                      {...registerForm.register("email")}
                    />
                    <span style={{ color: "red" }}>
                      {registerForm.formState.errors.email?.message}
                    </span>

                    <div style={{ position: "relative", width: "100%" }}>
                      <CustomInput
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter password"
                        {...registerForm.register("password")}
                        style={{
                          position: "relative",
                          width: "50%",
                          padding: "12px 40px 12px 14px",
                          borderRadius: "8px",
                          border: "1px solid #ddd",
                          fontSize: "14px",
                        }}
                      />
                      <i
                        className={`bi ${
                          showPassword ? "bi-eye" : "bi-eye-slash"
                        }`}
                        onClick={() => setShowPassword((prev) => !prev)}
                        style={{
                          position: "absolute",
                          right: "12px",
                          top: "70%",
                          transform: "translateY(-50%)",
                          cursor: "pointer",
                          fontSize: "18px",
                          color: "#666",
                          padding: "",
                        }}
                      />
                    </div>
                    <span style={{ color: "red" }}>
                      {registerForm.formState.errors.password?.message}
                    </span>

                    <div style={{ position: "relative", width: "100%" }}>
                      <CustomInput
                        label="Repeat Password"
                        type={showRepeatPassword ? "text" : "password"}
                        placeholder="Repeat password"
                        {...registerForm.register("repeatPassword")}
                        style={{
                          position: "relative",
                          width: "50%",
                          padding: "12px 40px 12px 14px",
                          borderRadius: "8px",
                          border: "1px solid #ddd",
                          fontSize: "14px",
                        }}
                      />
                      <i
                        className={`bi ${
                          showRepeatPassword ? "bi-eye" : "bi-eye-slash"
                        }`}
                        onClick={() => setShowRepeatPassword((prev) => !prev)}
                        style={{
                          position: "absolute",
                          right: "12px",
                          top: "70%",
                          transform: "translateY(-50%)",
                          cursor: "pointer",
                          fontSize: "18px",
                          color: "#666",
                          padding: "",
                        }}
                      />
                    </div>
                    <span style={{ color: "red" }}>
                      {registerForm.formState.errors.repeatPassword?.message}
                    </span>

                    <span style={{ color: "red" }}>{errorMessage}</span>

                    <button
                      type="submit"
                      style={{
                        ...submitButton,
                        pointerEvents: isLoading ? "none" : "auto",
                        opacity: isLoading ? 0.6 : 1,
                      }}
                      disabled={isLoading}
                    >
                      {isLoading ? <div className="loader" /> : "Register"}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
