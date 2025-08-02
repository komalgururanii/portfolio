import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { staggerContainer, fadeInUp } from "../../utils/helpers";

const SkillsPreview = () => {
  // Define Komal's skills with icons
  const skillCategories = {
    "Front-End": [
      { name: "HTML", level: 90, icon: "🌐" },
      { name: "CSS", level: 85, icon: "🎨" },
      { name: "JavaScript", level: 80, icon: "⚡" },
      { name: "React.js", level: 85, icon: "⚛️" },
      { name: "Tailwind CSS", level: 80, icon: "💨" },
      { name: "Bootstrap", level: 75, icon: "🅱️" },
    ],
    "Back-End": [
      { name: "Node.js", level: 75, icon: "🟢" },
      { name: "Express.js", level: 70, icon: "🚀" },
      { name: "MongoDB", level: 70, icon: "🍃" },
      { name: "SQL", level: 65, icon: "🗄️" },
      { name: "REST APIs", level: 75, icon: "🔌" },
    ],
    Tools: [
      { name: "Git", level: 80, icon: "📊" },
      { name: "VS Code", level: 90, icon: "💻" },
      { name: "Redux", level: 65, icon: "🔄" },
      { name: "Twilio API", level: 60, icon: "📱" },
      { name: "Google Maps API", level: 60, icon: "🗺️" },
    ],
  };

  return (
    <section className="section-padding bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 relative overflow-hidden">
      {/* Background Enhancement */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-300/20 to-purple-300/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-300/20 to-pink-300/20 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            My{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Skills
            </span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Expertise in modern technologies and frameworks to build scalable,
            performance-driven web applications
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {Object.entries(skillCategories).map(([category, categorySkills]) => (
            <motion.div
              key={category}
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-white/20 dark:border-slate-700/50 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xl font-bold mr-4 shadow-lg">
                    {category.charAt(0)}
                  </div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {category}
                  </h3>
                </div>

                <div className="space-y-5">
                  {categorySkills.map((skill) => (
                    <div key={skill.name} className="group/skill">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-lg flex items-center justify-center text-lg group-hover/skill:scale-110 transition-transform duration-200 shadow-md">
                            {skill.icon}
                          </div>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded-full">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="relative">
                        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden shadow-inner">
                          <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            whileInView={{
                              width: `${skill.level}%`,
                              opacity: 1,
                            }}
                            transition={{
                              duration: 1.5,
                              delay: 0.3,
                              ease: "easeOut",
                            }}
                            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full shadow-lg relative"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-50 animate-pulse"></div>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            to="/about"
            className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-blue-500/25"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></span>
            <span className="relative flex items-center">
              View All Skills
              <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsPreview;
