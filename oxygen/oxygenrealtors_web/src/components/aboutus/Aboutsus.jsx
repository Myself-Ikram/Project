import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import StatsOverlay from "./StatsOverlay";
import Header from "../header/header";
import Footer from "../footer/footersection";
import WhyChooseUs from "./WhyChooseus";
import DeliveredProjects from "./DeliveredProjects";
import TeamSection from "./TeamSection";
import RealEstateSupervision from "./RealstateSupervision";
import WeAre from "./Weare";


export default function Aboutus() {
  return (
    <div>
      <Header />
       <StatsOverlay/>
       <WhyChooseUs/>
       {/* <DeliveredProjects/>
       <TeamSection/>
       <RealEstateSupervision/> */}
       <WeAre/>
      <Footer />
    </div>
  );
}
