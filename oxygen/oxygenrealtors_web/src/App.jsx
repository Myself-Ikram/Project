import React from "react";
import { Routes, Route } from 'react-router-dom';
import Header from "./components/header/header";
import MainHomePage from "./components/mainpages/mainhomepage";
import Aboutus from "./components/aboutus/Aboutsus";
import ContactUs from "./components/Contactus/ContactMain";
import Services from "./components/Services/ServicesMain";
import Projects from "./components/Projects/ProjectsMain";
import PlotDetails from "./components/ProjectDetail/PlotDetail";
export default function App(){
  return(
      <Routes>    
         <Route path="/" element={<MainHomePage/>} />
        <Route path="/aboutus" element={<Aboutus/>} />
          <Route path="/contact" element={<ContactUs/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/plotdetail/:name" element={<PlotDetails/>} />

      </Routes>
  )
}