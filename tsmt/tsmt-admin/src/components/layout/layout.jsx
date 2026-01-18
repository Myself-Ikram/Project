import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom"; // added useNavigate
import logo from '../../assets/images/logo.jpg';
import {
  HomeIcon,
  UserIcon,
  GiftIcon,
  PuzzlePieceIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Colors } from "../constants/constant";

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const navigate = useNavigate(); // for redirection

  useEffect(() => {
    // ✅ Check token and role
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || !role) {
      // Redirect if either is missing
      navigate("/", { replace: true });
    }
  }, [navigate]);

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
    localStorage.removeItem("role");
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
        <div>
          <div className="flex justify-between items-center mb-6">
            {/* <img src={logo} alt="Logo" className="w-60 h-35" /> */}
            <h3 className="text-black text-3xl font-bold">Assuraix</h3>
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
              <NavLink to="/clients" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Clients
              </NavLink>
            </li>
            <li>
              <NavLink to="/category" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Category
              </NavLink>
            </li>
            <li>
              <NavLink to="/admins" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Admins
              </NavLink>
            </li>
            <li>
              <NavLink to="/staff" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Staff
              </NavLink>
            </li>
            <li>
              <NavLink to="/payments" className={linkClasses}>
                <GiftIcon className="h-5 w-5" />
                Payments
              </NavLink>
            </li>
            <li>
              <NavLink to="/places" className={linkClasses}>
                <PuzzlePieceIcon className="h-5 w-5" />
                Places
              </NavLink>
            </li>
             <li>
              <NavLink to="/support" className={linkClasses}>
                <PuzzlePieceIcon className="h-5 w-5" />
                Support
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings" className={linkClasses}>
                <PuzzlePieceIcon className="h-5 w-5" />
                Settings
              </NavLink>
            </li>
          </ul>
        </div>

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
