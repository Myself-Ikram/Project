import React from "react";
import { motion } from "framer-motion";
import Banner from "../../assets/images/banner.jpg"; 

export default function BannerImage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemLeft = {
    hidden: { opacity: 0, x: -50 },
    show: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const itemRight = {
    hidden: { opacity: 0, x: 50 },
    show: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
        delay: 0.5
      }
    }
  };

  const hoverEffect = {
    scale: 1.05,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={container}
      className="bg-gradient-to-r from-[#C1DEE8] to-[#FBD9B9] rounded-xl overflow-hidden mt-6 mx-0 md:mx-10 shadow-md"
    >
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full px-6 md:px-25 py-10">
        {/* Left Content */}
        <motion.div 
          variants={container}
          className="w-full md:w-1/2 space-y-6 text-left"
        >
          <motion.p 
            variants={itemLeft}
            className="text-gray-600 text-sm"
          >
            Welcome to Realstate
          </motion.p>
          
          <motion.h1 
            variants={itemLeft}
            className="text-4xl md:text-4xl font-bold leading-tight text-gray-900"
          >
           Discover Your <br /> Ideal Plot
          </motion.h1>
          
          <motion.p 
            variants={itemLeft}
            className="text-gray-700 text-sm md:text-base max-w-md"
          >
  Explore prime land parcels and residential plots in well connected locations with access to essential amenities etc..
          </motion.p>

          {/* Email Input with Button */}
        <motion.div 
          variants={itemLeft}
          className="flex flex-col sm:flex-row items-stretch gap-0  sm:gap-0 mt-4 bg-white rounded-full overflow-hidden shadow-md w-full sm:max-w-md"
          whileHover={hoverEffect}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-2 outline-none text-sm text-gray-900 placeholder-gray-500 bg-white rounded-full sm:rounded-none"
          />

          <button className="bg-black text-white px-5 py-2 text-sm font-semibold rounded-full sm:rounded-r-full sm:rounded-l-none hover:bg-gray-800 transition-colors">
            Get a Free Consultation
          </button>
        </motion.div>


        </motion.div>

        {/* Right Image */}
        <motion.div 
          variants={itemRight}
          className="flex justify-center mb-8 md:mb-0 "
          whileHover={hoverEffect}
        >
          <img
            src={Banner}
            alt="Modern House" 
            style={{width:'650px', height:'350px'}}
            className="max-w-md md:max-w-lg rounded-lg"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}