import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { hosturl } from '../../libs/Constant';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './PlotCards.css'; // Import custom CSS for scrollbar hiding

const PlotCards = () => {
  const [plotData, setPlotData] = useState([]);
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);
  const [scrollAmount, setScrollAmount] = useState(0);

  useEffect(() => {
    axios.get(`${hosturl}/unregistered/allventures/counts`)
      .then(response => {
        const livePlots = response.data
          .filter(plot => plot.isLive === true)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Most recent first
        setPlotData(livePlots);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);


  useEffect(() => {
    const calculateAndSetScrollAmount = () => {
      if (scrollContainerRef.current && plotData.length > 0) {
        const firstCard = scrollContainerRef.current.querySelector('.plot-card-item');
        if (firstCard) {
          const cardWidth = firstCard.offsetWidth;
          const gapWidth = 24; // Tailwind gap-6 = 1.5rem = 24px
          setScrollAmount(cardWidth + gapWidth);
        }
      }
    };

    calculateAndSetScrollAmount();
    window.addEventListener('resize', calculateAndSetScrollAmount);
    return () => window.removeEventListener('resize', calculateAndSetScrollAmount);
  }, [plotData]);

  const scrollLeft = () => {
    if (scrollContainerRef.current && scrollAmount > 0) {
      scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current && scrollAmount > 0) {
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { stiffness: 100, damping: 10 }
    }
  };

  const hoverEffect = {
    scale: 1.03,
    transition: { stiffness: 800, damping: 10 }
  };

  return (
    <div className="py-8 px-5">
      <div className="flex justify-between items-center mb-8 px-4">
        <div>
          <p className="text-sm text-gray-500">Best Projects of the Year</p>
          <h2 className="text-3xl md:text-4xl font-bold">Our Projects</h2>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={scrollLeft}
            className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center focus:outline-none hover:bg-gray-300"
            aria-label="Scroll left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={scrollRight}
            className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center focus:outline-none hover:bg-gray-800"
            aria-label="Scroll right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <motion.div
        ref={scrollContainerRef}
        variants={container}
        initial="hidden"
        animate="show"
        className="flex overflow-x-auto space-x-6 pb-4 px-4 no-scrollbar snap-x snap-mandatory"
      >
        {plotData.length === 0 ? (
          <div className="text-center text-gray-500 w-full py-10">No live plots available at the moment.</div>
        ) : (
          plotData.map((plot, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={hoverEffect}
              onClick={() => navigate(`/plotdetail/${plot.name?.replace(' ', '-')}?id=${plot._id}`, { state: { id: plot._id } })}
              className="plot-card-item flex-shrink-0 w-[80vw] sm:w-[50vw] md:w-[calc(100vw/4.5)] max-w-none card bg-white shadow-xl relative cursor-pointer hover:shadow-2xl transition-shadow"
            >
              <motion.figure className="relative">
                <motion.img
                  src={`${hosturl}${plot.image}`}
                  alt="Plot"
                  className="h-55 w-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  className="absolute top-2 left-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  Recently Launched
                </motion.div>
              </motion.figure>
              <div className="card-body p-4">
                <motion.h2 className="card-title text-lg" whileHover={{ color: "#dc2626" }}>
                  {plot.name}
                </motion.h2>
                <motion.p className="text-sm text-gray-500 flex items-center gap-1" whileHover={{ x: 2 }}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                  </svg>
                  {plot.location}
                </motion.p>
                <motion.p className="text-sm" whileHover={{ x: 2 }}>
                  <span className="font-semibold">Unit Size:</span>{' '}
                  <span className="text-red-600">{plot.unitSize} {plot.unitSizeType}</span>
                </motion.p>
                <motion.p className="text-sm" whileHover={{ x: 2 }}>
                  <span className="font-semibold">Development Size:</span> {plot.developmentSize} {plot.developmentSizeType}
                </motion.p>
                <motion.div
                  className="flex justify-between mt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="bg-green-500 text-white px-3 py-1 text-xs rounded">
                    {plot.totalPlots} Total Plots
                  </div>
                  <div className="bg-yellow-500 text-white px-3 py-1 text-xs rounded">
                    {plot.sold} sold
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
};

export default PlotCards;
