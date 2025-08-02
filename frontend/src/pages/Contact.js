import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiUser,
  HiChatAlt,
  HiPaperAirplane,
  HiGlobeAlt,
  HiClock,
} from "react-icons/hi";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { contactAPI } from "../utils/api";
import { fadeInUp, staggerContainer } from "../utils/helpers";
import toast from "react-hot-toast";

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [contactLoading, setContactLoading] = useState(false);

  const socialLinks = [
    {
      icon: FaGithub,
      href: "https://github.com/komalgururanii",
      label: "GitHub",
      color: "hover:text-white",
      bgColor: "hover:bg-gray-800",
    },
    {
      icon: FaLinkedin,
      href: "http://www.linkedin.com/in/komal-gururani",
      label: "LinkedIn",
      color: "hover:text-white",
      bgColor: "hover:bg-blue-600",
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/916397682792",
      label: "WhatsApp",
      color: "hover:text-white",
      bgColor: "hover:bg-green-500",
    },
  ];

  const contactInfo = [
    {
      icon: HiMail,
      label: "Email",
      value: "komalgururani319@gmail.com",
      href: "mailto:komalgururani319@gmail.com",
    },
    {
      icon: HiPhone,
      label: "Phone",
      value: "(+91) 6397682792",
      href: "tel:+916397682792",
    },
    {
      icon: HiLocationMarker,
      label: "Location",
      value: "India",
      href: "#",
    },
    {
      icon: HiGlobeAlt,
      label: "Website",
      value: "komalgururani.dev",
      href: "#",
    },
    {
      icon: HiClock,
      label: "Response Time",
      value: "Within 24 hours",
      href: "#",
    },
  ];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactLoading(true);

    try {
      await contactAPI.send(contactForm);
      toast.success("Message sent successfully! I'll get back to you soon.");
      setContactForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setContactLoading(false);
    }
  };

  const handleContactChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-purple-50 to-cyan-50 dark:from-slate-900 dark:via-purple-900 dark:to-blue-900 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-200/30 to-purple-200/30 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full filter blur-3xl animate-pulse animation-delay-200"></div>
        </div>

        <div className="container-custom relative z-10 py-20">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-black mb-6"
            >
              Get In{" "}
              <span className="bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                Touch
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto"
            >
              Have a project in mind or just want to chat? I'd love to hear from
              you. Let's create something amazing together!
            </motion.p>

            {/* Social Links */}
            <motion.div
              variants={fadeInUp}
              className="flex justify-center space-x-4 mb-12"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50 text-gray-600 dark:text-gray-400 ${social.color} ${social.bgColor} transition-all duration-300 shadow-lg hover:shadow-xl`}
                  aria-label={social.label}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="section-padding bg-gradient-to-br from-purple-50 via-white to-cyan-50 dark:from-purple-900/20 dark:via-slate-900 dark:to-blue-900/20">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16"
          >
            {/* Contact Information */}
            <motion.div variants={fadeInUp} className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                  Let's Start a Conversation
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                  I'm always excited to work on new projects and collaborate
                  with talented people. Whether you have a question, a project
                  idea, or just want to say hello, I'd love to hear from you.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <motion.a
                    key={index}
                    href={contact.href}
                    variants={fadeInUp}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="flex items-center space-x-4 p-6 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                      <contact.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {contact.label}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {contact.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={fadeInUp}>
              <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                  Send Me a Message
                </h3>

                <form onSubmit={handleContactSubmit} className="space-y-6">
                  {/* Name Field */}
                  <motion.div variants={fadeInUp} className="relative">
                    <HiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white transition-all"
                      placeholder="Your Name"
                    />
                  </motion.div>

                  {/* Email Field */}
                  <motion.div variants={fadeInUp} className="relative">
                    <HiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleContactChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white transition-all"
                      placeholder="your.email@example.com"
                    />
                  </motion.div>

                  {/* Subject Field */}
                  <motion.div variants={fadeInUp} className="relative">
                    <HiChatAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      name="subject"
                      value={contactForm.subject}
                      onChange={handleContactChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white transition-all"
                      placeholder="Project Subject"
                    />
                  </motion.div>

                  {/* Message Field */}
                  <motion.div variants={fadeInUp}>
                    <textarea
                      name="message"
                      value={contactForm.message}
                      onChange={handleContactChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white resize-none transition-all"
                      placeholder="Tell me about your project or say hello!"
                    />
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    variants={fadeInUp}
                    type="submit"
                    disabled={contactLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center"
                  >
                    {contactLoading ? (
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce animation-delay-100"></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce animation-delay-200"></div>
                      </div>
                    ) : (
                      <>
                        Send Message
                        <HiPaperAirplane className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
