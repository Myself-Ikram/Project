import React, { useContext, useState } from "react";
import { NavLink, Route } from "react-router-dom";
import Cookies from "js-cookie";
import { useTranslation } from "react-i18next";
import { Button, WindmillContext } from "@windmill/react-ui";
import { IoLogOutOutline } from "react-icons/io5";

//internal import
import sidebar from "@/routes/sidebar";
// import SidebarSubMenu from "SidebarSubMenu";
import logo from "@/assets/img/logo/logo.png";
import { AdminContext } from "@/context/AdminContext";
import SidebarSubMenu from "@/components/sidebar/SidebarSubMenu";
const SidebarContent = () => {
  const { t } = useTranslation();
  const { mode } = useContext(WindmillContext);
  const { dispatch } = useContext(AdminContext);

  const userRole = localStorage.getItem("role"); // Get user role

  const restrictedRoutes = ["Admins", "Payment History", "Delivery Boys"]; // Restricted routes for non-admin users

  const handleLogOut = () => {
    dispatch({ type: "USER_LOGOUT" });
    localStorage.removeItem("role");
    Cookies.remove("adminInfo");
  };

  return (
    <div className="py-4 text-gray-500 dark:text-gray-400 mb-20">
      <a className=" text-white dark:text-white" href="/dashboard">

        <div
          style={{
            width: 110, borderRadius: 10
          }}
          className="ml-6 p-2"
        >
          <img src={logo} alt="bya" width={"110"} />
        </div>
      </a>
      <ul className="mt-8">
        {sidebar
          ?.filter((route) => userRole === "superadmin" || !restrictedRoutes.includes(route.name)) // Filter restricted routes
          .map((route) =>
            route.routes ? (
              <SidebarSubMenu route={route} key={route.name} />
            ) : (
              <li className="relative" key={route.name}>
                <NavLink
                  exact
                  to={route.path}
                  target={`${route?.outside ? "_blank" : "_self"}`}
                  className="px-6 py-4 inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-secondary"
                  activeStyle={{
                    color: '#f84171',
                  }}
                  rel="noreferrer"
                >
                  <Route path={route.path} exact={route.exact}>
                    <span
                      className="absolute inset-y-0 left-0 w-1 bg-secondary rounded-tr-lg rounded-br-lg"
                      aria-hidden="true"
                    ></span>
                  </Route>
                  <route.icon className="w-5 h-5" aria-hidden="true" />
                  <span className="ml-4">{t(`${route.name}`)}</span>
                </NavLink>
              </li>
            )
          )}
      </ul>
      <span className="lg:fixed bottom-0 px-6 py-6 w-64 mx-auto relative mt-3 block">
        <Button onClick={handleLogOut} size="large" className="w-full">
          <span className="flex items-center">
            <IoLogOutOutline className="mr-3 text-lg" />
            <span className="text-sm">{t("LogOut")}</span>
          </span>
        </Button>
      </span>
    </div>
  );
};

export default SidebarContent;


