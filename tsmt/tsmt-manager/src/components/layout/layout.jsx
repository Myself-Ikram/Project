import React, { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import logo from '../../assets/images/logo.png';
import {
  HomeIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Colors } from "../constants/constant";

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
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
      ? "bg-[#fff] text-black shadow-md"
      : "hover:bg-[#fff]/80 hover:text-black text-white"
    }`;

  return (
    <div className="flex h-screen bg-base-100 overflow-hidden">
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:relative w-64 p-4 h-full z-30 transition-all duration-300 ease-in-out 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 shadow-xl md:shadow-none 
        overflow-y-auto flex flex-col justify-between`}
        style={{ backgroundColor: Colors.primary }}
      >
        {/* Top section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            {/* <h2 className="text-2xl font-bold text-white">Ohrange</h2> */}
            <img src={logo} alt="Logo" className="w-50 h-auto" />
            {isMobile && (
              <button
                onClick={() => setIsOpen(false)}
                className="btn btn-ghost btn-sm rounded-full p-1"
              >
                <XMarkIcon className="h-5 w-5 text-white" />
              </button>
            )}
          </div>

          <ul className="menu space-y-1">
            <li>
              <NavLink to="/dashboard" className={linkClasses}>
                <HomeIcon className="h-5 w-5" />
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/projects" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Projects
              </NavLink>
            </li>
            <li>
              <NavLink to="/staff" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Staff
              </NavLink>
            </li>

          </ul>
        </div>
        {/* Bottom section */}
        <div className="space-y-2">
          <button
            onClick={handleLogout}
            className="w-full btn btn-contained btn-white text-sm border-black"
          >
            Logout
          </button>
          <div className="text-xs text-black opacity-70 text-center font-bold">
            © 2025 tsmt
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div
          className="navbar shadow-md px-4 sticky top-0 z-10"
          style={{ backgroundColor: Colors.secondary, color: "white" }}
        >
          <div className="flex-none md:hidden">
            <button
              className="btn btn-square btn-ghost text-black"
              onClick={() => setIsOpen(!isOpen)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>
        </div>

        <main
          className="overflow-y-auto flex-1"
          style={{ backgroundColor: "#fff" }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
