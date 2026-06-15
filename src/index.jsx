import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import AppV2 from "./APPv2.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLogin from "./Admin/AdminLogin";
import Admin from "./Admin/Admin";
import LoginPage from "./APPv2/LoginPage";
import DemoWelcomeModal from "./components/DemoWelcomeModal.jsx";

const handleLogin = (email) => {
  localStorage.setItem("email", email);
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <DemoWelcomeModal />
      <Routes>
        <Route path="/" element={<AppV2 />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/admin" element={<Admin />} />
        <Route
          path="/login"
          element={<LoginPage onLogin={handleLogin} />}
        />
      </Routes>
    </Router>
  </React.StrictMode>
);
