import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { hosturl } from '../../libs/Constant';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const PlotCards = () => {
  const [plotData, setPlotData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${hosturl}/unregistered/allventures/counts`)
      .then(response => {
        const livePlots = response.data.filter(plot => plot.isLive === true);
        setPlotData(livePlots);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        // type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const hoverEffect = {
    scale: 1.03,
    transition: {
      //   type: "spring",
      stiffness: 800,
      damping: 10
    }
  };

  return (
    <div className="py-8 px-4">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-xl font-semibold mb-6"
      >
        Find Your Perfect Plot Investment Opportunity
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {plotData.map((plot, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={hoverEffect}
            onClick={() => navigate(`/plotdetail/${plot.name?.replace(' ', '-')}?id=${plot._id}`, { state: { id: plot._id } })}
            className="card bg-white md:bg-base-100 shadow-xl relative cursor-pointer hover:shadow-2xl transition-shadow"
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
              <motion.h2
                className="card-title text-lg"
                whileHover={{ color: "#dc2626" }} // red-600
              >
                {plot.name}
              </motion.h2>
              <motion.p
                className="text-sm text-gray-500 flex items-center gap-1"
                whileHover={{ x: 2 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-red-500"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                </svg>
                {plot.location}
              </motion.p>
              <motion.p
                className="text-sm"
                whileHover={{ x: 2 }}
              >
                <span className="font-semibold">Unit Size:</span>{' '}
                <span className="text-red-600">{plot.unitSize} {plot?.unitSizeType}</span>
              </motion.p>
              <motion.p
                className="text-sm"
                whileHover={{ x: 2 }}
              >
                <span className="font-semibold">Development Size:</span> {plot.developmentSize} {plot?.developmentSizeType}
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
        ))}
      </motion.div>
    </div>
  );
};

export default PlotCards;