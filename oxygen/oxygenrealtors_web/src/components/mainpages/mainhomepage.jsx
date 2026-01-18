import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Header from "../header/header";
import Bannerimage from "../homepages/banner";
import FooterSection from "../footer/footersection";
import StepsSection from "../homepages/StepsSection";
import ProjectsSection from "../homepages/ProjectSection";
import RealEstateInfo from "../homepages/RealestateInfo";
import Newsletter from "../homepages/Newsletter";
import Testimonials from "../homepages/Testimonials";

export default function MainHomePage() {
  const location = useLocation();


  return (
    <div>
      <Header />
        <Bannerimage />
        <StepsSection />
        <ProjectsSection/>
        <RealEstateInfo/>
        <Testimonials/>

        <Newsletter/>
      {/* <div id="about">
        <AboutUs />
      </div>
      <div id="features">
        <AppFeatures />
      </div>
      <StatsSection />
      <WhyChooseUs />
  
      <DownloadAppSection />
      <FAQSection />
      <Testimonials />
      <div id="contact">
        <ContactUsSection />
      </div> */}
      <FooterSection />
    </div>
  );
}
