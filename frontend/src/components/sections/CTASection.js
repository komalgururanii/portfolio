import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight, HiMail, HiPhone } from "react-icons/hi";
import { fadeInUp, staggerContainer } from "../../utils/helpers";

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 text-white relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400/30 to-purple-400/30 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-full filter blur-3xl animate-float animation-delay-200"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-teal-400/20 rounded-full filter blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Work Together
            </span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Have a project in mind? I'd love to hear about it. Let's create
            something{" "}
            <span className="text-cyan-400 font-semibold">amazing</span>{" "}
            together!
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
          >
            <Link
              to="/contact"
              className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-cyan-500/25"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></span>
              <span className="relative flex items-center">
                Get In Touch
                <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <a
              href="mailto:komalgururani319@gmail.com"
              className="group relative inline-flex items-center px-8 py-4 bg-transparent border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-purple-500/25"
            >
              <span className="relative flex items-center">
                <HiMail className="mr-2" />
                Send Email
              </span>
            </a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-12"
          >
            <div className="group flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white shadow-lg">
                <HiMail className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-gray-300 text-sm">Email me at</p>
                <span className="text-white font-semibold">
                  komalgururani319@gmail.com
                </span>
              </div>
            </div>
            <div className="group flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white shadow-lg">
                <HiPhone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-gray-300 text-sm">Call me at</p>
                <span className="text-white font-semibold">
                  (+91) 6397682792
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
