import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiExternalLink, HiFilter, HiSearch } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import { projectsAPI } from "../utils/api";
import { fadeInUp, staggerContainer } from "../utils/helpers";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Komal's projects as fallback data
  const komalProjects = [
    {
      _id: "1",
      title: "Weather Detector Website",
      description:
        "A comprehensive weather application that provides real-time weather data for any location worldwide. Features include current weather conditions, 5-day forecasts, weather maps, and location-based automatic updates. Built with a clean, intuitive UI that works seamlessly across all devices.",
      shortDescription:
        "Real-time weather data application with clean UI and responsive design using OpenWeatherMap API",
      technologies: [
        "React.js",
        "JavaScript",
        "CSS",
        "OpenWeatherMap API",
        "Responsive Design",
      ],
      category: "Web Development",
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com/komalgururanii/weather-detector",
      liveUrl: "https://weather-detector-komal.netlify.app",
      featured: true,
      status: "Completed",
      createdAt: "2024-01-15",
    },
    {
      _id: "2",
      title: "Spotify Clone",
      description:
        "A fully functional music streaming web application that replicates Spotify's core features. Includes playlist management, album browsing, music player controls, search functionality, and responsive design. Features a modern UI with smooth animations and cross-browser compatibility.",
      shortDescription:
        "Web-based music player with playlist and album view. Cross-browser compatible and fully responsive",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Web Audio API",
        "Local Storage",
        "Responsive Design",
      ],
      category: "Web Development",
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com/komalgururanii/spotify-clone",
      liveUrl: "https://spotify-clone-komal.netlify.app",
      featured: true,
      status: "Completed",
      createdAt: "2023-11-20",
    },
    {
      _id: "3",
      title: "Netflix Clone",
      description:
        "A complete movie streaming platform built with the MERN stack. Features include user authentication, role-based access control, movie browsing by categories, search functionality, watchlist management, and admin panel for content management. Integrated with TMDb API for movie data and trailers.",
      shortDescription:
        "Movie streaming platform with authentication, role-based access and external API integration",
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "Redux",
        "JWT",
        "TMDb API",
        "Bcrypt",
      ],
      category: "Web Development",
      image: "/api/placeholder/600/400",
      githubUrl: "https://github.com/komalgururanii/netflix-clone",
      liveUrl: "https://netflix-clone-komal.herokuapp.com",
      featured: true,
      status: "Completed",
      createdAt: "2024-03-10",
    },
  ];

  const categories = [
    "All",
    "Web Development",
    "Mobile App",
    "Desktop App",
    "Machine Learning",
    "Other",
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await projectsAPI.getAll();
        const apiProjects = response.data.projects || [];
        // Use API projects if available, otherwise use Komal's projects as fallback
        const projectsToUse =
          apiProjects.length > 0 ? apiProjects : komalProjects;
        setProjects(projectsToUse);
        setFilteredProjects(projectsToUse);
      } catch (error) {
        console.error("Error fetching projects:", error);
        // If API fails, use Komal's projects as fallback
        setProjects(komalProjects);
        setFilteredProjects(komalProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    let filtered = projects;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (project) => project.category === selectedCategory
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (project) =>
          project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          project.technologies.some((tech) =>
            tech.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    setFilteredProjects(filtered);
  }, [projects, selectedCategory, searchTerm]);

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
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-slate-50 via-purple-50 to-cyan-50 dark:from-slate-900 dark:via-purple-900 dark:to-blue-900 overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-200/30 to-purple-200/30 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full filter blur-3xl animate-pulse animation-delay-200"></div>
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-black mb-6"
            >
              My{" "}
              <span className="bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                Projects
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8"
            >
              A showcase of my development journey through various web
              applications and digital solutions. Each project represents hours
              of learning, problem-solving, and creative implementation using
              modern technologies.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <div className="flex items-center space-x-2 px-6 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                <span className="text-2xl">🚀</span>
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  {projects.length}+ Projects Built
                </span>
              </div>
              <div className="flex items-center space-x-2 px-6 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                <span className="text-2xl">⚡</span>
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  Modern Tech Stack
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filters and Search with Enhanced Design */}
      <section className="py-12 bg-gradient-to-r from-white via-purple-50/50 to-cyan-50/50 dark:from-slate-800 dark:via-purple-900/20 dark:to-blue-900/20 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="container-custom">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
          >
            {/* Search with Enhanced Styling */}
            <motion.div
              variants={fadeInUp}
              className="relative flex-1 max-w-md"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <HiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search projects by name, tech, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-300 shadow-lg hover:shadow-xl"
                />
              </div>
            </motion.div>

            {/* Category Filter with Enhanced Design */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <HiFilter className="text-white w-5 h-5" />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-semibold text-lg">
                  Filter by Category:
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl ${
                      selectedCategory === category
                        ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-cyan-500/25"
                        : "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-700 border border-gray-200 dark:border-gray-600"
                    }`}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid with Enhanced Design */}
      <section className="section-padding bg-gradient-to-br from-slate-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-purple-900/20">
        <div className="container-custom">
          {filteredProjects.length > 0 ? (
            <>
              <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="mb-12"
              >
                <motion.div
                  variants={fadeInUp}
                  className="flex items-center justify-between flex-wrap gap-4"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-8 bg-gradient-to-b from-cyan-500 to-purple-600 rounded-full"></div>
                    <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                      Showing {filteredProjects.length} of {projects.length}{" "}
                      projects
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 px-4 py-2 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                    <span className="text-green-500 text-lg">●</span>
                    <span className="text-gray-600 dark:text-gray-400 font-medium">
                      Live & Interactive
                    </span>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project._id}
                    variants={fadeInUp}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
                  >
                    {/* Gradient Background on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Project Image with Enhanced Overlay */}
                    <div className="relative overflow-hidden rounded-t-3xl">
                      <img
                        src={project.image || "/placeholder-project.jpg"}
                        alt={project.title}
                        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                        <div className="flex space-x-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl text-gray-800 hover:text-purple-600 transition-all duration-300 shadow-lg"
                            aria-label="View source code"
                          >
                            <FaGithub size={24} />
                          </motion.a>
                          {project.liveUrl && (
                            <motion.a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.1, rotate: -5 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl text-gray-800 hover:text-cyan-600 transition-all duration-300 shadow-lg"
                              aria-label="View live demo"
                            >
                              <HiExternalLink size={24} />
                            </motion.a>
                          )}
                        </div>
                      </div>

                      {/* Enhanced Badges */}
                      {project.featured && (
                        <div className="absolute top-4 left-4">
                          <div className="flex items-center space-x-1 px-3 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold rounded-xl shadow-lg">
                            <span>⭐</span>
                            <span>Featured</span>
                          </div>
                        </div>
                      )}

                      <div className="absolute top-4 right-4">
                        <span
                          className={`px-3 py-2 text-sm font-bold rounded-xl shadow-lg ${
                            project.status === "Completed"
                              ? "bg-gradient-to-r from-green-400 to-emerald-500 text-white"
                              : project.status === "In Progress"
                              ? "bg-gradient-to-r from-blue-400 to-cyan-500 text-white"
                              : "bg-gradient-to-r from-gray-400 to-gray-500 text-white"
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Enhanced Project Content */}
                    <div className="relative z-10 p-8">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                          {project.title}
                        </h3>
                        <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-3 py-1 rounded-xl">
                          {project.category}
                        </span>
                      </div>

                      <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Enhanced Technologies */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.slice(0, 4).map((tech, index) => (
                          <span
                            key={index}
                            className="px-3 py-2 bg-gradient-to-r from-cyan-100 to-purple-100 dark:from-cyan-900/30 dark:to-purple-900/30 text-cyan-700 dark:text-cyan-300 text-sm font-medium rounded-xl border border-cyan-200 dark:border-cyan-700"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-sm font-medium rounded-xl">
                            +{project.technologies.length - 4} more
                          </span>
                        )}
                      </div>

                      {/* Enhanced Action Buttons */}
                      <div className="flex gap-3">
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 py-3 px-4 rounded-xl transition-all duration-300 text-center font-semibold shadow-lg hover:shadow-xl"
                        >
                          View Code
                        </motion.a>
                        {project.liveUrl && (
                          <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white py-3 px-4 rounded-xl transition-all duration-300 text-center font-semibold shadow-lg hover:shadow-xl shadow-cyan-500/25"
                          >
                            Live Demo
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </>
          ) : (
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="text-center py-20"
            >
              <div className="max-w-md mx-auto">
                <div className="w-32 h-32 bg-gradient-to-br from-cyan-100 to-purple-100 dark:from-cyan-900/30 dark:to-purple-900/30 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                  <span className="text-6xl">🔍</span>
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                  No Projects Found
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  {searchTerm || selectedCategory !== "All"
                    ? "No projects match your current search criteria. Try adjusting your filters or search terms."
                    : "Projects will be displayed here once added to the portfolio."}
                </p>
                {(searchTerm || selectedCategory !== "All") && (
                  <motion.button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("All");
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white py-4 px-8 rounded-2xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl shadow-cyan-500/25"
                  >
                    Clear All Filters
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;
