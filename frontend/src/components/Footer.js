import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
  FaCode,
  FaRocket,
  FaArrowUp,
} from "react-icons/fa";
import { HiLocationMarker, HiPhone } from "react-icons/hi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      href: "https://github.com/komalgururanii",
      color: "hover:text-white",
      bgGradient: "hover:bg-gradient-to-r hover:from-gray-700 hover:to-black",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      href: "http://www.linkedin.com/in/komal-gururani",
      color: "hover:text-white",
      bgGradient:
        "hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700",
    },
    {
      name: "Email",
      icon: FaEnvelope,
      href: "mailto:komalgururani319@gmail.com",
      color: "hover:text-white",
      bgGradient: "hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-600",
    },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const contactInfo = [
    {
      icon: HiLocationMarker,
      label: "Location",
      value: "India",
    },
    {
      icon: HiPhone,
      label: "Phone",
      value: "(+91) 6397682792",
    },
    {
      icon: FaEnvelope,
      label: "Email",
      value: "komalgururani319@gmail.com",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full filter blur-3xl animate-pulse animation-delay-200"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaCode className="text-white text-xl" />
                </div>
                <div>
                  <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Komal Gururani
                  </span>
                  <p className="text-sm text-gray-300">Fullstack Developer</p>
                </div>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed max-w-md mb-6">
                Passionate fullstack developer creating innovative digital
                solutions with modern technologies. Let's build something
                extraordinary together!
              </p>
              <div className="flex items-center space-x-2 text-cyan-400">
                <FaRocket className="text-lg animate-bounce" />
                <span className="font-semibold">Ready for new challenges</span>
              </div>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex space-x-4"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-gray-300 transition-all duration-300 ${social.color} ${social.bgGradient} border border-white/20 hover:border-white/40 shadow-lg hover:shadow-xl`}
                  aria-label={social.name}
                >
                  <social.icon size={22} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get In Touch
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                    <info.icon className="text-cyan-400 text-sm" />
                  </div>
                  <span className="text-gray-300 text-sm">{info.value}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="py-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-300">
              <span>&copy; {currentYear} Komal Gururani. Crafted with</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
              >
                <FaHeart className="text-red-500" />
              </motion.span>
              <span>and lots of ☕</span>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white hover:shadow-lg transition-all duration-300"
              aria-label="Scroll to top"
            >
              <FaArrowUp size={16} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
