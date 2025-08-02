import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight, HiExternalLink } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import { staggerContainer, fadeInUp } from "../../utils/helpers";

const ProjectsPreview = ({ projects }) => {
  // Define Komal's projects
  const komalProjects = [
    {
      _id: "1",
      title: "Weather Detector Website",
      description:
        "Real-time weather data application with clean UI and responsive design using OpenWeatherMap API",
      shortDescription:
        "Real-time weather data application with clean UI and responsive design using OpenWeatherMap API",
      technologies: ["React.js", "JavaScript", "CSS", "OpenWeatherMap API"],
      image: "/api/placeholder/400/250",
      githubUrl: "https://github.com/komalgururanii/weather-detector",
      liveUrl: "https://weather-detector-komal.netlify.app",
      featured: true,
    },
    {
      _id: "2",
      title: "Spotify Clone",
      description:
        "Web-based music player with playlist and album view. Cross-browser compatible and fully responsive",
      shortDescription:
        "Web-based music player with playlist and album view. Cross-browser compatible and fully responsive",
      technologies: ["HTML", "CSS", "JavaScript", "Web Audio API"],
      image: "/api/placeholder/400/250",
      githubUrl: "https://github.com/komalgururanii/spotify-clone",
      liveUrl: "https://spotify-clone-komal.netlify.app",
      featured: true,
    },
    {
      _id: "3",
      title: "Netflix Clone",
      description:
        "Movie streaming platform with authentication, role-based access and external API integration",
      shortDescription:
        "Movie streaming platform with authentication, role-based access and external API integration",
      technologies: ["MERN Stack", "Redux", "JWT", "TMDb API"],
      image: "/api/placeholder/400/250",
      githubUrl: "https://github.com/komalgururanii/netflix-clone",
      liveUrl: "https://netflix-clone-komal.herokuapp.com",
      featured: true,
    },
  ];

  const displayProjects =
    projects.length > 0 ? projects.slice(0, 3) : komalProjects;
  return (
    <section className="section-padding bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900 relative overflow-hidden">
      {/* Background Enhancement */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-300/20 to-blue-300/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-300/20 to-teal-300/20 rounded-full filter blur-3xl"></div>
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
            Featured{" "}
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Innovative solutions showcasing modern development practices and
            cutting-edge technologies
          </motion.p>
        </motion.div>

        {displayProjects.length > 0 ? (
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {displayProjects.map((project) => (
              <motion.div
                key={project._id}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-white/20 dark:border-slate-700/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image with Enhanced Overlay */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder-project.jpg"}
                    alt={project.title}
                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex space-x-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl text-gray-800 hover:text-blue-600 transition-all duration-200 transform hover:scale-110 shadow-lg"
                        aria-label="View source code"
                      >
                        <FaGithub size={24} />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl text-gray-800 hover:text-purple-600 transition-all duration-200 transform hover:scale-110 shadow-lg"
                          aria-label="View live demo"
                        >
                          <HiExternalLink size={24} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Gradient overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Enhanced Project Content */}
                <div className="p-8 relative z-10">
                  <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Enhanced Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full border border-blue-200/50 dark:border-blue-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-2 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 text-gray-600 dark:text-gray-400 text-sm font-medium rounded-full border border-gray-200/50 dark:border-gray-600/50">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Project Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-green-400 to-emerald-400 text-white text-xs font-bold rounded-full shadow-lg">
                      FEATURED
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center py-12"
          >
            <div className="mb-8">
              <div className="w-24 h-24 bg-gray-200 dark:bg-dark-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Projects Coming Soon
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                I'm currently working on some exciting projects. Check back
                soon!
              </p>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            to="/projects"
            className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-purple-500/25"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></span>
            <span className="relative flex items-center">
              View All Projects
              <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
