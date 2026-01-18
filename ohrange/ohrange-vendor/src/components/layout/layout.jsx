import React, { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  BuildingStorefrontIcon,
  CubeIcon,
  BellAlertIcon,
  ClipboardDocumentListIcon,
  ChartBarSquareIcon,
  LifebuoyIcon,
} from "@heroicons/react/24/outline";
import logo from "../../assets/logo.png"

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  /* ───────────────────────── Resize listener ───────────────────────── */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsOpen(window.innerWidth >= 768); // open by default on desktop
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ───────────────────────── Helpers ───────────────────────── */
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
      ? "bg-[#F84B02] text-white shadow-md"
      : "hover:bg-[#F84B02]/80 hover:text-white text-white"
    }`;

  /* ───────────────────────── UI ───────────────────────── */
  return (
    <div className="flex h-screen bg-base-100 overflow-hidden">
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ───────────── Sidebar ───────────── */}
      <aside
        className={`fixed md:relative w-64 p-4 h-full z-30 transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
        shadow-xl md:shadow-none overflow-y-auto flex flex-col justify-between`}
        style={{ backgroundColor: "#33BE00" }}
      >

        <div className="">
          {/* Brand / close btn */}
          <div className="flex justify-end mb-0">
            {isMobile && (
              <button
                onClick={() => setIsOpen(false)}
                className="btn btn-ghost btn-sm p-1"
              >
                <XMarkIcon className="h-5 w-5 text-white" />
              </button>
            )}
          </div>
          <div className="flex justify-center items-center">
            <div className="flex justify-center items-center mb-0 bg-white  w-34 rounded-4xl overflow-hidden">
              <img src={logo} alt="" className="h-24 w-32" />
              {/* <h2 className="text-2xl font-bold text-white"></h2> */}

            </div>
          </div>

          {/* Nav links */}
          <ul className="menu space-y-1 text-white">
            <li>
              <NavLink to="/dashboard" className={linkClasses}>
                <HomeIcon className="h-5 w-5" /> Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/my-store" className={linkClasses}>
                <BuildingStorefrontIcon className="h-5 w-5" /> My&nbsp;Store
              </NavLink>
            </li>

            <li>
              <NavLink to="/my-products" className={linkClasses}>
                <CubeIcon className="h-5 w-5" /> My&nbsp;Products
              </NavLink>
            </li>
            <li>
              <NavLink to="/boys" className={linkClasses}>
                <BuildingStorefrontIcon className="h-5 w-5" /> Delivery&nbsp;Boys
              </NavLink>
            </li>
            <li>
              <NavLink to="/inventory-alerts" className={linkClasses}>
                <BellAlertIcon className="h-5 w-5" /> Inventory&nbsp;Alerts
              </NavLink>
            </li>
            <li>
              <NavLink to="/orders" className={linkClasses}>
                <ClipboardDocumentListIcon className="h-5 w-5" /> Orders
              </NavLink>
            </li>
            <li>
              <NavLink to="/reports" className={linkClasses}>
                <ChartBarSquareIcon className="h-5 w-5" /> Reports
              </NavLink>
            </li>
            <li>
              <NavLink to="/support" className={linkClasses}>
                <LifebuoyIcon className="h-5 w-5" /> Support
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Logout */}
        <div className="space-y-2">
          <button
            onClick={handleLogout}
            className="w-full btn btn-contained btn-white text-sm border-black"
          >
            Logout
          </button>
          <div className="text-xs text-black opacity-70 text-center font-bold">
            © 2025 ohrange
          </div>
        </div>
      </aside>

      {/* ───────────── Main content ───────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar (hamburger) */}
        <header
          className="navbar shadow-md px-4 sticky top-0 z-10"
          style={{ backgroundColor: "#F84B02", color: "white" }}
        >
          <div className="flex-none md:hidden">
            <button
              className="btn btn-square btn-ghost text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>
        </header>

        {/* Routed pages */}
        <main className="overflow-y-auto flex-1" style={{ backgroundColor: "#f5f5f4" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
