import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiDownload,
  HiArrowRight,
  HiCode,
  HiLightBulb,
  HiRocket,
} from "react-icons/hi";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { projectsAPI } from "../utils/api";
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
} from "../utils/helpers";

// Import sections
import HeroSection from "../components/sections/HeroSection";
import SkillsPreview from "../components/sections/SkillsPreview";
import ProjectsPreview from "../components/sections/ProjectsPreview";
import CTASection from "../components/sections/CTASection";

const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch featured projects
        const projectsRes = await projectsAPI.getAll({
          featured: true,
          limit: 6,
        });

        setFeaturedProjects(projectsRes.data.projects || []);
      } catch (error) {
        console.error("Error fetching home data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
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
      {/* Hero Section */}
      <HeroSection />

      {/* Skills Preview */}
      <SkillsPreview />

      {/* Featured Projects */}
      <ProjectsPreview projects={featuredProjects} />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Home;
