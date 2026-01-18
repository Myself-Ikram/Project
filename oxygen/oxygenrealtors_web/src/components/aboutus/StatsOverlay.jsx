import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import aboutusbanner from '../../assets/aboutus/aboutusbanner.png';

const AnimatedNumber = ({ value, suffix = "" }) => {
  const [displayValue, setDisplayValue] = useState("0");
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    let currentNumber = 0;
    const targetNumber = parseInt(value);
    const increment = targetNumber / 30; // Adjust speed by changing divisor

    const timer = setInterval(() => {
      currentNumber += increment;
      if (currentNumber >= targetNumber) {
        currentNumber = targetNumber;
        clearInterval(timer);
        setIsAnimating(false);
      }
      setDisplayValue(Math.floor(currentNumber).toString());
    }, 20); // Adjust interval for smoother/faster animation

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.span 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {displayValue}{suffix}
      {isAnimating && (
        <motion.span
          className="ml-1"
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            repeat: Infinity,
            duration: 0.8,
          }}
        >
          |
        </motion.span>
      )}
    </motion.span>
  );
};

const AnimatedText = ({ text }) => {
  const [displayText, setDisplayText] = useState("");
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsAnimating(false);
      }
    }, 50); // Adjust typing speed here

    return () => clearInterval(typingInterval);
  }, [text]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {displayText}
      {isAnimating && (
        <motion.span
          className="ml-1"
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            repeat: Infinity,
            duration: 0.8,
          }}
        >
          |
        </motion.span>
      )}
    </motion.span>
  );
};

export default function StatsOverlay() {
  return (
    <motion.div
      className="relative w-full h-[500px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${aboutusbanner})`,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Dark overlay */}
      <motion.div
        className="absolute inset-0 bg-black opacity-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1 }}
      />

      {/* Stats */}
      <motion.div 
        className="relative z-10 text-white text-center w-full px-6 max-w-6xl"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8">
          <div className="md:col-span-2 flex justify-end w-full gap-10">
            <motion.div 
              className="flex flex-col md:items-start"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold">
                <AnimatedNumber value="25" />+
              </h2>
              <p className="text-lg">
                <AnimatedText text="Years of Experience" />
              </p>
            </motion.div>
            
            <motion.div 
              className="flex flex-col md:items-start"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold">
                <AnimatedNumber value="60" />+
              </h2>
              <p className="text-lg">
                <AnimatedText text="Projects Completed" />
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            className="md:col-span-2 flex justify-end w-full"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="text-start">
              <h2 className="text-4xl font-bold">
                <AnimatedNumber value="6" />k+
              </h2>
              <p className="text-lg">
                <AnimatedText text="Trusted by Thousands" />
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}