import React, { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  LifebuoyIcon,
} from "@heroicons/react/24/outline";
import logo from "../../assets/logo.png";

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsOpen(window.innerWidth >= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
      ? "bg-white text-[#EB6E22] shadow-md"
      : "hover:bg-white/20 hover:text-white text-white"
    }`;

  return (
    <div className="flex h-screen bg-base-100 overflow-hidden">
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative w-64 p-4 h-full z-30 transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
        shadow-xl md:shadow-none overflow-y-auto flex flex-col justify-between`}
        style={{ backgroundColor: "#14942F" }}
      >
        <div>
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
            <div className="flex justify-center items-center mb-2 bg-white w-34 rounded-4xl overflow-hidden">
              <img src={logo} alt="Logo" className="h-24 w-32" />
            </div>
          </div>

          {/* Nav Links */}
          <ul className="menu space-y-1 text-white">
            <li>
              <NavLink to="/dashboard" className={linkClasses}>
                <HomeIcon className="h-5 w-5" /> Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/ventures" className={linkClasses}>
                <BriefcaseIcon className="h-5 w-5" /> Ventures
              </NavLink>
            </li>
            <li>
              <NavLink to="/details" className={linkClasses}>
                <DocumentTextIcon className="h-5 w-5" /> Details
              </NavLink>
            </li>
            <li>
              <NavLink to="/support" className={linkClasses}>
                <LifebuoyIcon className="h-5 w-5" /> Support
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="space-y-2">
          <button
            onClick={handleLogout}
            className="w-full btn btn-contained bg-white text-[#14942F] text-sm border-none hover:bg-white/90"
          >
            Logout
          </button>
          <div className="text-xs text-white opacity-80 text-center font-bold">
            © 2025 Oxygen Realtors
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header
          className="navbar shadow-md px-4 sticky top-0 z-10"
          style={{ backgroundColor: "white" }}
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

        <main className="overflow-y-auto flex-1" style={{ backgroundColor: "#f5f5f4" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
