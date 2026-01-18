import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../header/header";
import Footer from "../footer/footersection";
import ContactBanner from "./ContactBanner";
import GetInTouch from "./GetinTouch";
import ContactInfoAndMap from "./ContactLocation";



export default function ContactUs() {
  return (
    <div>
      <Header />
      <ContactBanner/>
      <GetInTouch/>
      <ContactInfoAndMap/>
     
      <Footer />
    </div>
  );
}
