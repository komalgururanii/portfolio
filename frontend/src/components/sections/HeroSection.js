import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiDownload, HiArrowRight } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import komalImage from "../../assets/images/komal.jpg";

const HeroSection = () => {
  const socialLinks = [
    {
      icon: FaGithub,
      href: "https://github.com/komalgururanii",
      label: "GitHub",
    },
    {
      icon: FaLinkedin,
      href: "http://www.linkedin.com/in/komal-gururani",
      label: "LinkedIn",
    },
    {
      icon: FaInstagram,
      href: "https://instagram.com/komalgururanii",
      label: "Instagram",
    },
  ];

  const downloadCV = () => {
    // Replace with your actual CV file path
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Komal_Gururani_Resume.pdf";
    link.click();
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900">
      {/* Enhanced Background with Mesh Gradient */}
      <div className="absolute inset-0">
        {/* Animated Gradient Mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-teal-600/20 animate-pulse"></div>

        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float animation-delay-200"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-teal-400/30 to-blue-400/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float animation-delay-400"></div>

        {/* Geometric Shapes */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-white/10 rounded-lg transform rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full animate-bounce"></div>

        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left relative z-10"
          >
            {/* Greeting with Enhanced Design */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6"
            >
              <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-md border border-purple-300/20 text-white rounded-full text-sm font-medium shadow-lg">
                <span className="mr-2 animate-wave text-lg">👋</span>
                Hello, I'm a
              </span>
            </motion.div>

            {/* Enhanced Name with Gradient and Shadow */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl">
                Komal Gururani
              </span>
            </motion.h1>

            {/* Enhanced Role with Typewriter Effect */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xl md:text-3xl font-bold text-white mb-8 tracking-wide"
            >
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Fullstack Developer
              </span>
              <span className="text-white/80"> | </span>
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                MERN Stack Enthusiast
              </span>
            </motion.p>

            {/* Enhanced Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              "Crafting immersive digital experiences with{" "}
              <span className="text-cyan-400 font-semibold">
                modern technologies
              </span>{" "}
              and{" "}
              <span className="text-purple-400 font-semibold">
                creative innovation
              </span>
              ."
            </motion.p>

            {/* Enhanced Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
            >
              <Link
                to="/projects"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-purple-500/25"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></span>
                <span className="relative flex items-center">
                  View My Work
                  <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              <button
                onClick={downloadCV}
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-cyan-500/25"
              >
                <span className="relative flex items-center">
                  Download Resume
                  <HiDownload className="ml-2 group-hover:translate-y-1 transition-transform" />
                </span>
              </button>
            </motion.div>

            {/* Enhanced Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex justify-center lg:justify-start space-x-6 mt-8"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 1.4 + index * 0.1,
                    type: "spring",
                    stiffness: 300,
                  }}
                  className="group p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white hover:text-cyan-400 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25"
                  aria-label={social.label}
                >
                  <social.icon
                    size={28}
                    className="group-hover:rotate-12 transition-transform duration-300"
                  />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Enhanced Profile Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end relative"
          >
            <div className="relative">
              {/* Glowing Ring Animation */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full opacity-30 blur-lg"
              />

              {/* Secondary Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-2 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 rounded-full opacity-40 blur-md"
              />

              {/* Profile Container with Glass Effect */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative w-80 h-80 md:w-96 md:h-96 bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-2 shadow-2xl"
              >
                {/* Profile Image */}
                <img
                  src={komalImage}
                  alt="Komal Gururani"
                  className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white/30"
                />

                {/* Floating Tech Icons */}
                <motion.div
                  animate={{ y: [-10, 10, -10], rotate: [0, 180, 360] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-2xl shadow-lg border-4 border-white/30"
                >
                  ⚡
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10], rotate: [360, 180, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center text-2xl shadow-lg border-4 border-white/30"
                >
                  🚀
                </motion.div>

                <motion.div
                  animate={{ x: [-10, 10, -10], rotate: [0, -180, -360] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                  className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-xl shadow-lg border-4 border-white/30"
                >
                  ✨
                </motion.div>

                <motion.div
                  animate={{ x: [10, -10, 10], rotate: [0, 180, 360] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
                  className="absolute top-1/4 -left-8 w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-xl shadow-lg border-4 border-white/30"
                >
                  💻
                </motion.div>
              </motion.div>

              {/* Code snippet floating effect */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                className="absolute top-8 -left-12 bg-black/80 backdrop-blur-md border border-green-500/50 rounded-lg p-3 text-green-400 text-sm font-mono shadow-lg"
              >
                <div>{"<Code />"}</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute bottom-8 -right-16 bg-black/80 backdrop-blur-md border border-blue-500/50 rounded-lg p-3 text-blue-400 text-sm font-mono shadow-lg"
              >
                <div>{"{ React }"}</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"></div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
