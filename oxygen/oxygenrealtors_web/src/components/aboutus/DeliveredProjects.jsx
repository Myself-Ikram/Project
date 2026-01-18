import React from "react";
import project1 from '../../assets/aboutus/project1.png';
import project2 from '../../assets/aboutus/project2.png';
import project3 from '../../assets/aboutus/project3.png';
import project4 from '../../assets/aboutus/project4.png';
import project5 from '../../assets/aboutus/project5.png';

export default function DeliveredProjects() {
  const projects = [
    { img: project1, border: "border-[#A7B4FF]" }, // Light blue
    { img: project2, border: "border-[#FFC2D1]" }, // Light pink
    { img: project3, border: "border-[#FFC58C]" }, // Peach
    { img: project4, border: "border-[#99E2D0]" }, // Mint green
    { img: project5, border: "border-[#A3F7BF]" }, // Light green
  ];

  return (
    <section className="py-5 w-full bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl md:text-3xl font-semibold mb-8 text-center">Delivered Projects</h2>

        <div className="flex justify-center gap-15 flex-wrap w-full">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`w-30 h-30 md:w-30 md:h-30 rounded-full border-6 ${project.border} flex items-center justify-center shadow-sm transition duration-300 ease-in-out hover:scale-105`}
            >
              <img src={project.img} alt={`Project ${index + 1}`} className="w-12 md:w-14" />
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="mt-8 px-6 py-2 bg-[#FBD9B9] text-black font-semibold rounded-full hover:bg-[#f9cba3] transition">
            Know More
          </button>
        </div>
      </div>
    </section>
  );
}
