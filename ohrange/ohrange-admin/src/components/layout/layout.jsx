import React, { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  HomeIcon,
  UserIcon,
  GiftIcon,
  PuzzlePieceIcon,
  RectangleGroupIcon,
  TagIcon,
  CreditCardIcon,
  ChartBarSquareIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { RiCustomerServiceFill } from "react-icons/ri";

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
      ? "bg-[#F84B02] text-white shadow-md"
      : "hover:bg-[#F84B02]/80 hover:text-white text-white"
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
        style={{ backgroundColor: "#33BE00" }}
      >
        {/* Top section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Ohrange</h2>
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
              <NavLink to="/users" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Users
              </NavLink>
            </li>
            <li>
              <NavLink to="/vendors" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Vendors
              </NavLink>
            </li>
            <li>
              <NavLink to="/deliveryboys" className={linkClasses}>
                <UserIcon className="h-5 w-5" />
                Delivery Boys
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className={linkClasses}>
                <GiftIcon className="h-5 w-5" />
                Products
              </NavLink>
            </li>
            <li>
              <NavLink to="/categories" className={linkClasses}>
                <PuzzlePieceIcon className="h-5 w-5" />
                Categories
              </NavLink>
            </li>
            <li>
              <NavLink to="/subcategories" className={linkClasses}>
                <PuzzlePieceIcon className="h-5 w-5" />
                Sub Categories
              </NavLink>
            </li>
            <li>
              <NavLink to="/payments" className={linkClasses}>
                <CreditCardIcon className="h-5 w-5" />
                Payments
              </NavLink>
            </li>
            <li>
              <NavLink to="/vendor/support" className={linkClasses}>
                <RiCustomerServiceFill className="h-5 w-5" />
                Vendor Support Tickets
              </NavLink>
            </li>
            <li>
              <NavLink to="/coupons" className={linkClasses}>
                <TagIcon className="h-5 w-5" />
                Promocodes
              </NavLink>
            </li>
            <li>
              <NavLink to="/banners" className={linkClasses}>
                <RectangleGroupIcon className="h-5 w-5" />
                Banners
              </NavLink>
            </li>
            <li>
              <NavLink to="/deliverytype" className={linkClasses}>
                <ChartBarSquareIcon className="h-5 w-5" />
                Delivery Types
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
            © 2025 ohrange
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div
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
