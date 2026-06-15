import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSideBar from "./AdminSideBar.jsx";
import AdminPage from "./AdminPage.jsx";
import { apiFetch } from "../config/api.js";
import "../style.css";

export default function Admin() {
  const [accessGranted, setAccessGranted] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const res = await apiFetch("/admin/check_access", { method: "GET" });

        if (!res.ok) {
          throw new Error("Access denied");
        }

        const data = await res.json();
        if (data.success) {
          setAccessGranted(true);
        } else {
          navigate("/adminlogin");
        }
      } catch (err) {
        console.error("Access check failed:", err);
        navigate("/adminlogin");
      } finally {
        setLoading(false);
      }
    };

    checkAccess();
  }, [navigate]);

  if (loading) return <div>Checking admin access...</div>;
  if (!accessGranted) return null;

  return (
    <div className="app-container">
      <AdminSideBar />
      <AdminPage />
    </div>
  );
}
