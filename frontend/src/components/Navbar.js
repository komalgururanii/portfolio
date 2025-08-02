import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX, HiSun, HiMoon } from "react-icons/hi";
import { useTheme } from "../context/ThemeContext";
import { scrollToElement } from "../utils/helpers";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();
  const location = useLocation();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleNavClick = (href) => {
    if (href.startsWith("#")) {
      scrollToElement(href.substring(1), 80);
    }
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-gray-200/30 dark:border-gray-700/30"
          : "bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Enhanced Logo with More Presence */}
          <Link to="/" className="flex items-center space-x-4 group">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 400 }}
              className="relative w-14 h-14 bg-gradient-to-br from-cyan-500 via-purple-600 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/25"
            >
              <span className="text-white font-black text-xl">K</span>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-purple-600 to-pink-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
            </motion.div>
            <div className="hidden sm:block">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-2xl font-black text-gray-900 dark:text-white">
                  Komal
                </span>
                <span className="text-2xl font-black bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 bg-clip-text text-transparent ml-2">
                  Gururani
                </span>
              </motion.div>
            </div>
          </Link>

          {/* Enhanced Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index + 0.3 }}
              >
                <Link
                  to={item.href}
                  className={`relative px-6 py-3 text-base font-bold rounded-2xl transition-all duration-300 group ${
                    location.pathname === item.href
                      ? "text-white bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 shadow-2xl shadow-cyan-500/25 transform scale-105"
                      : "text-gray-700 dark:text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 hover:shadow-xl hover:shadow-cyan-500/20 hover:scale-105"
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {location.pathname === item.href && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 rounded-2xl blur opacity-75"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  {location.pathname !== item.href && (
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></div>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Enhanced Right side buttons */}
          <div className="flex items-center space-x-4">
            {/* Enhanced Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className="p-3 rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:shadow-lg transition-all duration-300"
              aria-label="Toggle theme"
            >
              {darkMode ? <HiSun size={24} /> : <HiMoon size={24} />}
            </motion.button>

            {/* Enhanced Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
              className="md:hidden border-t border-gray-200/30 dark:border-gray-700/30 backdrop-blur-xl"
            >
              <div className="py-6 space-y-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-b-2xl mx-4 mb-4 shadow-2xl">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Link
                      to={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className={`block px-6 py-4 text-lg font-bold rounded-2xl transition-all duration-300 ${
                        location.pathname === item.href
                          ? "text-white bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 shadow-xl shadow-cyan-500/25 transform scale-105"
                          : "text-gray-700 dark:text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 hover:shadow-lg hover:scale-105"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
