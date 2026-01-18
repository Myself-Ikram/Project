import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  HomeIcon,
  UserIcon,
  CreditCardIcon,
  BriefcaseIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { RiCustomerServiceFill } from "react-icons/ri";
import { FaUserTie, FaProjectDiagram } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import logoImg from "../../assets/images/logo.png";

const COLORS = {
  primary: "#007FE6",
};

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const navigate = useNavigate();

  // Auth Guard: check localStorage
  const [clientRole, setClientRole] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const clientId = localStorage.getItem("clientId");
    const clientName = localStorage.getItem("name");
    const role = localStorage.getItem("role");
    setClientRole(role);

    if (!token || !clientId || !clientName || !role) {
      handleLogout(); // Invalid or missing session
    }
  }, []);

  // Handle screen size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsOpen(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    // localStorage.removeItem("token");
    // localStorage.removeItem("clientId");
    // localStorage.removeItem("name");
    // localStorage.removeItem("role");
    localStorage.clear(); // ✅ Clear all localStorage items
    navigate("/");
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
      ? "bg-white text-[#007FE6] shadow-md"
      : "hover:bg-white/80 hover:text-[#007FE6] text-white"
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
        style={{ backgroundColor: COLORS.primary }}
      >
        {/* Top section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <img src={logoImg} alt="Logo" className="h-6" />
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
            {/* Dashboard link (always visible) */}
            <li>
              <NavLink to="/dashboard" className={linkClasses}>
                <HomeIcon className="h-5 w-5" />
                Dashboard
              </NavLink>
            </li>
            {/* Projects link (always visible) */}
            <li>
              <NavLink to="/projects" className={linkClasses}>
                <FaProjectDiagram className="h-5 w-5" />
                Projects
              </NavLink>
            </li>

            {/* Conditional links based on role */}
            {clientRole && clientRole !== "staff" && (
              <>
                <li>
                  <NavLink to="/staffs" className={linkClasses}>
                    <FaUserTie className="h-5 w-5" />
                    Staff
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/payments" className={linkClasses}>
                    <CreditCardIcon className="h-5 w-5" />
                    Payments
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/support" className={linkClasses}>
                    <RiCustomerServiceFill className="h-5 w-5" />
                    Support
                  </NavLink>
                </li>
              </>
            )}
            <li>
              <NavLink to="/profile" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Profile
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Bottom section */}
        <div className="space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-white text-[#007FE6] font-medium py-2 px-4 rounded-lg border border-[#007FE6] hover:bg-gray-100 transition"
          >
            <FiLogOut />
            Logout
          </button>
          <div className="text-xs text-white opacity-80 text-center font-bold">
            © 2025 tsmt
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div
          className="navbar shadow-md px-4 sticky top-0 z-10"
          style={{ backgroundColor: "white" }}
        >
          <div className="flex-none md:hidden">
            <button
              className="btn btn-square btn-ghost text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              <Bars3Icon className="h-6 w-6 text-[#007FE6]" />
            </button>
          </div>
        </div>

        <main
          className="overflow-y-auto flex-1"
          style={{ backgroundColor: "#f5f5f4" }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}