import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiDownload,
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiStar,
  HiCode,
  HiLightBulb,
} from "react-icons/hi";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
} from "react-icons/fa";
import { fadeInUp, staggerContainer } from "../utils/helpers";
import komalImage from "../assets/images/komal.jpg";

const About = () => {
  // Define Komal's skills with detailed information
  const skillsData = [
    // Front-End Skills
    {
      name: "HTML",
      category: "Front-End",
      proficiency: 90,
      color: "#E34F26",
      icon: "🌐",
    },
    {
      name: "CSS",
      category: "Front-End",
      proficiency: 85,
      color: "#1572B6",
      icon: "🎨",
    },
    {
      name: "JavaScript",
      category: "Front-End",
      proficiency: 80,
      color: "#F7DF1E",
      icon: "⚡",
    },
    {
      name: "React.js",
      category: "Front-End",
      proficiency: 85,
      color: "#61DAFB",
      icon: "⚛️",
    },
    {
      name: "Tailwind CSS",
      category: "Front-End",
      proficiency: 80,
      color: "#38B2AC",
      icon: "💨",
    },
    {
      name: "Bootstrap",
      category: "Front-End",
      proficiency: 75,
      color: "#7952B3",
      icon: "🅱️",
    },

    // Back-End Skills
    {
      name: "Node.js",
      category: "Back-End",
      proficiency: 75,
      color: "#339933",
      icon: "🟢",
    },
    {
      name: "Express.js",
      category: "Back-End",
      proficiency: 70,
      color: "#000000",
      icon: "🚀",
    },
    {
      name: "MongoDB",
      category: "Back-End",
      proficiency: 70,
      color: "#47A248",
      icon: "🍃",
    },
    {
      name: "SQL",
      category: "Back-End",
      proficiency: 65,
      color: "#336791",
      icon: "🗄️",
    },
    {
      name: "REST APIs",
      category: "Back-End",
      proficiency: 75,
      color: "#FF6B35",
      icon: "🔌",
    },

    // Tools & Technologies
    {
      name: "Git",
      category: "Tools",
      proficiency: 80,
      color: "#F05032",
      icon: "📊",
    },
    {
      name: "VS Code",
      category: "Tools",
      proficiency: 90,
      color: "#007ACC",
      icon: "💻",
    },
    {
      name: "Redux",
      category: "Tools",
      proficiency: 65,
      color: "#764ABC",
      icon: "🔄",
    },
    {
      name: "Twilio API",
      category: "Tools",
      proficiency: 60,
      color: "#F22F46",
      icon: "📱",
    },
    {
      name: "Google Maps API",
      category: "Tools",
      proficiency: 60,
      color: "#4285F4",
      icon: "🗺️",
    },
  ];

  const [loading, setLoading] = useState(false);

  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Komal_Gururani_Resume.pdf";
    link.click();
  };

  const socialLinks = [
    {
      icon: FaGithub,
      href: "https://github.com/komalgururanii",
      label: "GitHub",
      color: "hover:text-gray-900 dark:hover:text-white",
    },
    {
      icon: FaLinkedin,
      href: "http://www.linkedin.com/in/komal-gururani",
      label: "LinkedIn",
      color: "hover:text-blue-600",
    },
  ];

  const experience = [
    {
      title: "GSSOC 2024 Participant",
      company: "GirlScript Summer of Code",
      period: "2024",
      description:
        "Participated in one of India's largest open-source programs, contributing to real-world projects and learning collaborative development.",
      icon: "🏆",
      color: "from-orange-400 to-pink-500",
    },
    {
      title: "GenAI Hackathon Participant",
      company: "Various Organizations",
      period: "2024",
      description:
        "Participated in GenAI hackathons, exploring artificial intelligence applications and innovative solutions using modern technologies.",
      icon: "🤖",
      color: "from-blue-400 to-purple-500",
    },
    {
      title: "Front-End Developer",
      company: "Freelance Projects",
      period: "2023 - Present",
      description:
        "Building responsive, user-friendly web applications using React.js, JavaScript, and modern CSS frameworks. Focus on clean code and great user experiences.",
      icon: "💻",
      color: "from-cyan-400 to-blue-500",
    },
  ];

  const education = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Indira Gandhi National Open University (IGNOU), India",
      period: "2022 - 2025",
      description:
        "Currently pursuing BCA with focus on web development, programming fundamentals, and software engineering principles. Expected graduation: 2025.",
      icon: "🎓",
      color: "from-purple-400 to-pink-500",
    },
  ];

  const stats = [
    { number: "15+", label: "Projects Completed", icon: HiCode },
    { number: "2+", label: "Years Learning", icon: HiLightBulb },
    { number: "100%", label: "Dedication", icon: HiStar },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="loading-dots">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Enhanced Design */}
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
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[80vh]"
          >
            {/* About Content with Enhanced Typography - Left Side */}
            <motion.div
              variants={fadeInUp}
              className="space-y-8 order-2 lg:order-1"
            >
              <div>
                <motion.h1
                  variants={fadeInUp}
                  className="text-5xl md:text-6xl font-black mb-6"
                >
                  About{" "}
                  <span className="bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                    Me
                  </span>
                </motion.h1>
                <motion.p
                  variants={fadeInUp}
                  className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6"
                >
                  I am a passionate full-stack developer currently pursuing my
                  BCA from IGNOU. As a fresher, I am eager to learn and
                  contribute to real-world web development projects. I
                  specialize in building responsive, user-friendly applications
                  using the{" "}
                  <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                    MERN stack
                  </span>
                  .
                </motion.p>
                <motion.p
                  variants={fadeInUp}
                  className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
                >
                  When I'm not coding, you can find me exploring new
                  technologies, participating in hackathons, or contributing to
                  open-source projects like{" "}
                  <span className="font-semibold text-purple-600 dark:text-purple-400">
                    GSSOC 2024
                  </span>
                  . I'm passionate about turning creative ideas into interactive
                  digital experiences that solve real-world problems.
                </motion.p>
              </div>

              {/* Stats Section */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-3 gap-4"
              >
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="text-center p-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <stat.icon className="w-8 h-8 mx-auto mb-2 text-cyan-600 dark:text-cyan-400" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Contact Info with Enhanced Design */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <HiMail className="text-white text-lg" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    komalgururani319@gmail.com
                  </span>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <HiPhone className="text-white text-lg" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    (+91) 6397682792
                  </span>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <HiLocationMarker className="text-white text-lg" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    India
                  </span>
                </div>
              </motion.div>

              {/* Buttons with Enhanced Design */}
              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={downloadCV}
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-cyan-500/25"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></span>
                  <span className="relative flex items-center">
                    Download Resume
                    <HiDownload className="ml-2 group-hover:translate-y-1 transition-transform" />
                  </span>
                </button>

                <div className="flex space-x-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50 text-gray-600 dark:text-gray-400 ${social.color} transition-all duration-300 shadow-lg hover:shadow-xl`}
                      aria-label={social.label}
                    >
                      <social.icon size={24} />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Profile Image with Enhanced Design - Right Side */}
            <motion.div
              variants={fadeInUp}
              className="flex justify-center lg:justify-center order-1 lg:order-2 -mt-12 lg:-mt-16"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>
                <div className="relative bg-white dark:bg-slate-800 p-3 rounded-3xl shadow-2xl">
                  <img
                    src={komalImage}
                    alt="Komal Gururani"
                    className="w-[350px] h-[350px] md:w-[400px] md:h-[400px] object-cover rounded-2xl shadow-2xl"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-3xl animate-bounce shadow-2xl">
                  👋
                </div>
                {/* Enhanced Floating Elements */}
                <div className="absolute top-6 -left-6 w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center animate-float shadow-xl">
                  <FaReact className="text-white text-2xl" />
                </div>
                <div className="absolute top-24 -right-10 w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center animate-float animation-delay-200 shadow-xl">
                  <FaNodeJs className="text-white text-2xl" />
                </div>
                <div className="absolute bottom-20 -left-8 w-14 h-14 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center animate-float animation-delay-400 shadow-xl">
                  <FaDatabase className="text-white text-xl" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section with Modern Design */}
      <section className="section-padding bg-gradient-to-br from-purple-50 via-white to-cyan-50 dark:from-purple-900/20 dark:via-slate-900 dark:to-blue-900/20">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                My{" "}
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
                  Skills
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                I specialize in modern web technologies and frameworks,
                constantly expanding my skillset to stay current with industry
                best practices.
              </p>
            </motion.div>

            {/* Skills organized by category */}
            {["Front-End", "Back-End", "Tools"].map(
              (category, categoryIndex) => (
                <motion.div
                  key={category}
                  variants={fadeInUp}
                  className="mb-16"
                >
                  <h3 className="text-2xl font-bold mb-8 text-center">
                    <span
                      className={`
                    ${
                      category === "Front-End"
                        ? "text-blue-600 dark:text-blue-400"
                        : ""
                    }
                    ${
                      category === "Back-End"
                        ? "text-green-600 dark:text-green-400"
                        : ""
                    }
                    ${
                      category === "Tools"
                        ? "text-purple-600 dark:text-purple-400"
                        : ""
                    }
                  `}
                    >
                      {category}
                    </span>{" "}
                    Development
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillsData
                      .filter((skill) => skill.category === category)
                      .map((skill, index) => (
                        <motion.div
                          key={skill.name}
                          variants={fadeInUp}
                          whileHover={{
                            scale: 1.05,
                            y: -5,
                            transition: { duration: 0.2 },
                          }}
                          className="group relative p-6 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                          {/* Gradient Background on Hover */}
                          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-3">
                                <div className="text-2xl">{skill.icon}</div>
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                                  {skill.name}
                                </h4>
                              </div>
                              <div className="text-sm font-bold text-gray-600 dark:text-gray-400">
                                {skill.proficiency}%
                              </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-2">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.proficiency}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                                className={`h-3 rounded-full bg-gradient-to-r
                                ${
                                  category === "Front-End"
                                    ? "from-blue-400 to-cyan-400"
                                    : ""
                                }
                                ${
                                  category === "Back-End"
                                    ? "from-green-400 to-emerald-400"
                                    : ""
                                }
                                ${
                                  category === "Tools"
                                    ? "from-purple-400 to-pink-400"
                                    : ""
                                }
                              `}
                              />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                  </div>
                </motion.div>
              )
            )}
          </motion.div>
        </div>
      </section>

      {/* Experience Section with Modern Timeline Design */}
      <section className="section-padding bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900/20 dark:to-purple-900/20">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                My{" "}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Journey
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                From participating in open-source programs to building
                real-world applications, here's my development journey so far.
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500"></div>

              <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="space-y-12"
              >
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className={`flex items-center ${
                      index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                    }`}
                  >
                    {/* Content Card */}
                    <div className="w-5/12">
                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="group relative p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300"
                      >
                        {/* Gradient Background */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${exp.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                        ></div>

                        <div className="relative z-10">
                          <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-2xl mr-4">
                              {exp.icon}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                {exp.title}
                              </h3>
                              <p className="text-lg font-semibold text-purple-600 dark:text-purple-400">
                                {exp.company}
                              </p>
                            </div>
                          </div>

                          <div className="mb-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 dark:from-purple-900/30 dark:to-pink-900/30 dark:text-purple-300">
                              {exp.period}
                            </span>
                          </div>

                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      </motion.div>
                    </div>

                    {/* Timeline Node */}
                    <div className="flex-shrink-0 w-2/12 flex justify-center">
                      <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full border-4 border-white dark:border-slate-900 shadow-lg z-10"></div>
                    </div>

                    {/* Empty Space */}
                    <div className="w-5/12"></div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section with Modern Design */}
      <section className="section-padding bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-cyan-900/20 dark:via-slate-900 dark:to-blue-900/20">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                My{" "}
                <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Education
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Building a strong foundation in computer science and
                continuously learning new technologies to excel in web
                development.
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="max-w-4xl mx-auto"
            >
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group relative p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${edu.color} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  ></div>

                  <div className="relative z-10">
                    <div className="flex items-start space-x-6">
                      {/* Icon */}
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                          {edu.icon}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                              {edu.degree}
                            </h3>
                            <p className="text-lg font-semibold text-cyan-600 dark:text-cyan-400">
                              {edu.school}
                            </p>
                          </div>
                          <div className="mt-2 lg:mt-0">
                            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-800 dark:from-cyan-900/30 dark:to-blue-900/30 dark:text-cyan-300">
                              {edu.period}
                            </span>
                          </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section with Modern Grid Design */}
      <section className="section-padding bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 dark:from-orange-900/20 dark:via-pink-900/20 dark:to-purple-900/20">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Achievements &{" "}
                <span className="bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Events
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                From hackathons to open-source contributions, here are some
                highlights from my journey in the tech community.
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {/* GSSOC Achievement */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-pink-500/10 to-red-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center text-3xl mr-4 shadow-lg">
                      🏆
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        GSSOC 2024 Participant
                      </h3>
                      <p className="text-orange-600 dark:text-orange-400 font-semibold">
                        GirlScript Summer of Code
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Participated in one of India's largest open-source programs,
                    contributing to real-world projects and learning
                    collaborative development practices with the community.
                  </p>
                </div>
              </motion.div>

              {/* GenAI Hackathon Achievement */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-indigo-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl mr-4 shadow-lg">
                      🤖
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        GenAI Hackathon Participant
                      </h3>
                      <p className="text-purple-600 dark:text-purple-400 font-semibold">
                        Multiple Organizations
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Actively participated in GenAI hackathons, exploring
                    cutting-edge artificial intelligence applications and
                    developing innovative solutions using modern AI
                    technologies.
                  </p>
                </div>
              </motion.div>

              {/* Open Source Contributions */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-emerald-500/10 to-teal-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-3xl mr-4 shadow-lg">
                      <FaGitAlt className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Open Source Contributions
                      </h3>
                      <p className="text-green-600 dark:text-green-400 font-semibold">
                        GitHub Community
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Active contributor to open-source projects, helping improve
                    existing codebases and creating useful tools for the
                    developer community.
                  </p>
                </div>
              </motion.div>

              {/* Portfolio & Projects */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-indigo-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-3xl mr-4 shadow-lg">
                      💻
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        15+ Projects Completed
                      </h3>
                      <p className="text-cyan-600 dark:text-cyan-400 font-semibold">
                        Web Development
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Built numerous web applications using React.js, Node.js, and
                    modern frameworks, showcasing skills in full-stack
                    development and responsive design.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
