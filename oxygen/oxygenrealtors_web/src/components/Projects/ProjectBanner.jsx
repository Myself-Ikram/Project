import React from 'react';
import projectbanner from '../../assets/images/projectbanner.png';
import Colors from '../../libs/colors';

const ProjectBanner = () => {
  return (
    <div className="hero min-h-[50vh] relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${projectbanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        }}
      ></div>

      {/* Black overlay */}
      <div
        className="absolute inset-0 bg-black"
        style={{
          opacity: 0.3, // Adjust this value to make it darker or lighter
          zIndex: 1,
        }}
      ></div>

      {/* Foreground content */}
      <div className="hero-content text-center text-neutral-content relative z-10">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold" style={{ color: Colors.primary }}>
            Projects
          </h1>
        </div>
      </div>
    </div>
  );
};

export default ProjectBanner;
