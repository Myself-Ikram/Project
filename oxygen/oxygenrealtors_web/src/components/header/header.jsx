import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { FaLock } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import logo from '../../assets/images/logo.png'
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const normalizePath = (path) => path.replace(/\/+$/, "").split("?")[0];
  const isActive = (path) => normalizePath(location.pathname) === normalizePath(path);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Animation variants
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
    hidden: { opacity: 0, y: -20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const mobileMenu = {
    hidden: { opacity: 0, height: 0 },
    show: {
      opacity: 1,
      height: "auto",
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    exit: { opacity: 0, height: 0 }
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
    <motion.header
      className="bg-white px-8 md:px-10 md:py-2 sticky top-0 z-50 font-sans shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}

    >
      <div className="flex justify-between items-center">
        {/* Logo Section */}
        <motion.div
          whileHover={hoverEffect}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/" className="flex items-center gap-1" onClick={() => { scrollToTop(); setMenuOpen(false); }}>
            <img src={logo} width={100} height='auto' />
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <motion.nav
          className="hidden md:flex items-center gap-10 text-sm font-medium"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {[
            { path: "/", label: "Home" },
            { path: "/aboutus", label: "About Us" },
            { path: "/services", label: "Services" },
            { path: "/projects", label: "Projects" },
          ].map(({ path, label }) => (
            <motion.div
              key={path}
              variants={item}
              whileHover={hoverEffect}
            >
              <Link
                to={path}
                onClick={scrollToTop}
                className={`transition-all ${isActive(path)
                  ? "text-red-600 font-semibold"
                  : "text-black hover:text-red-600"
                  }`}
              >
                {label}
              </Link>
            </motion.div>
          ))}

          <motion.div
            variants={item}
            whileHover={hoverEffect}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/contact">
              <button
                onClick={scrollToTop}
                className={`px-5 py-2 rounded-full shadow-md text-sm font-medium transition-all ${isActive("/contact")
                  ? "bg-red-500 text-white"
                  : "bg-white text-black border border-gray-300 hover:bg-red-500 hover:text-white"
                  }`}
              >
                Contact us
              </button>
            </Link>
          </motion.div>
        </motion.nav>

        {/* Mobile Menu Icon */}
        <motion.div
          className="md:hidden"
          whileHover={hoverEffect}
          whileTap={{ scale: 0.9 }}
        >
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl focus:outline-none"
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="md:hidden mt-4 flex flex-col space-y-2 text-sm font-medium"
            variants={mobileMenu}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            {[
              { path: "/", label: "Home" },
              { path: "/aboutus", label: "About Us" },
              { path: "/services", label: "Services" },
              { path: "/projects", label: "Projects" },
            ].map(({ path, label }, index) => (
              <motion.div
                key={path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={path}
                  onClick={() => {
                    scrollToTop();
                    setMenuOpen(false);
                  }}
                  className={`block py-2 ${isActive(path) ? "text-red-600" : "text-black"}`}
                >
                  {label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link
                to="/contact"
                onClick={() => {
                  scrollToTop();
                  setMenuOpen(false);
                }}
              >
                <button className="bg-red-500 text-white px-4 py-2 rounded-full w-full text-left">
                  Contact us
                </button>
              </Link>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;