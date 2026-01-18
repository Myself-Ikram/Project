import React from "react";
import { Outlet } from "react-router-dom";
import "../../styles/Home.css"
import logo from "../../assets/iria2026.png"
const Home = () => {
  return (
    <div className="container">
      <div className="image-container">
        <img src={logo} style={{ width: "100%" }} />
      </div>
      <Outlet />
    </div>
  );
};

export { Home };
