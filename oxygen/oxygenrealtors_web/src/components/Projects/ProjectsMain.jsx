import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../header/header";
import Footer from "../footer/footersection";
import ProjectBanner from "./ProjectBanner";
import PlotCards from "./PlotCards";


export default function Projects() {
  return (
    <div>
      <Header />
       <ProjectBanner/>
       <PlotCards/>
      <Footer />
    </div>
  );
}
