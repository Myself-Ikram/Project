import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../header/header";
import Footer from "../footer/footersection";
import OurServices from "./Ourservices";
import RealEstateSolutions from "./RealEstateSolutions";
import PlotSelection from "./Plotselection";

export default function Services() {
  return (
    <div>
      <Header />
      <OurServices/>
      <RealEstateSolutions/>
       <PlotSelection/>
      <Footer />
    </div>
  );
}
