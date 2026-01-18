import React, { useRef, useEffect, useState } from "react";
import services1 from '../../assets/images/services1.png';
import services2 from '../../assets/images/services2.png';
import services3 from '../../assets/images/services3.png';

const projectData = [
  {
    title: "Residential Plots",
    image: services1,
    desc: "Ideal for building your dream home in a serene environment..",
  },
  {
    title: "Commericial Plots",
    image: services2,
    desc: "Perfect for establishing your business in a thriving location.",
  },
  {
    title: "Investment Plots",
    image: services3,
    desc: "High-potential plots for maximizing your investment returns.",
  },

];

export default function PlotSelection() {
  const scrollContainerRef = useRef(null);


  return (
    <section className="px-4 md:px-20 py-12 pb-20">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl md:text-3xl font-bold">Our projects</h2>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
       
        className="flex gap-6 overflow-x-hidden" // Use overflow-x-hidden to remove scrollbar
      >
        {projectData.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)]"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-52 object-cover rounded-sm mb-4"
            />
            <h3 className="font-semibold text-lg text-black">{item.title}</h3>
            <p className="text-sm text-gray-500 my-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}