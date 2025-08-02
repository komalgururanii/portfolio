import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiCollection,
  HiChatAlt,
  HiMail,
  HiEye,
  HiTrendingUp,
  HiUsers,
  HiStar,
} from "react-icons/hi";
import { projectsAPI, testimonialsAPI, contactAPI } from "../../utils/api";
import { fadeInUp, staggerContainer, formatDate } from "../../utils/helpers";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTestimonials: 0,
    unreadMessages: 0,
    featuredProjects: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch all data in parallel
        const [projectsRes, testimonialsRes, contactsRes] = await Promise.all([
          projectsAPI.getAll(),
          testimonialsAPI.getAllAdmin(),
          contactAPI.getAll(),
        ]);

        const projects = projectsRes.data.projects || [];
        const testimonials = testimonialsRes.data.testimonials || [];
        const contacts = contactsRes.data.contacts || [];

        setStats({
          totalProjects: projects.length,
          totalTestimonials: testimonials.filter((t) => t.approved).length,
          unreadMessages: contacts.filter((c) => !c.read).length,
          featuredProjects: projects.filter((p) => p.featured).length,
        });

        // Combine recent activity
        const activity = [
          ...contacts.slice(0, 3).map((contact) => ({
            type: "message",
            title: `New message from ${contact.name}`,
            date: contact.createdAt,
            id: contact._id,
          })),
          ...testimonials.slice(0, 2).map((testimonial) => ({
            type: "testimonial",
            title: `New testimonial from ${testimonial.name}`,
            date: testimonial.createdAt,
            id: testimonial._id,
          })),
        ];

        activity.sort((a, b) => new Date(b.date) - new Date(a.date));
        setRecentActivity(activity.slice(0, 5));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: "Total Projects",
      value: stats.totalProjects,
      icon: HiCollection,
      color: "bg-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
      textColor: "text-blue-600 dark:text-blue-400",
    },
    {
      title: "Approved Testimonials",
      value: stats.totalTestimonials,
      icon: HiChatAlt,
      color: "bg-green-500",
      bgColor: "bg-green-100 dark:bg-green-900/30",
      textColor: "text-green-600 dark:text-green-400",
    },
    {
      title: "Unread Messages",
      value: stats.unreadMessages,
      icon: HiMail,
      color: "bg-red-500",
      bgColor: "bg-red-100 dark:bg-red-900/30",
      textColor: "text-red-600 dark:text-red-400",
    },
    {
      title: "Featured Projects",
      value: stats.featuredProjects,
      icon: HiStar,
      color: "bg-yellow-500",
      bgColor: "bg-yellow-100 dark:bg-yellow-900/30",
      textColor: "text-yellow-600 dark:text-yellow-400",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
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
    <motion.div
      initial="initial"
      animate="animate"
      variants={staggerContainer}
      className="space-y-6"
    >
      {/* Welcome Section */}
      <motion.div variants={fadeInUp}>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome back! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Here's what's happening with your portfolio today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={fadeInUp}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            whileHover={{ scale: 1.02 }}
            className="card p-6"
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div variants={fadeInUp} className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Activity
            </h2>
            <HiEye className="w-5 h-5 text-gray-400" />
          </div>

          {recentActivity.length > 0 ? (
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div
                    className={`p-2 rounded-full ${
                      activity.type === "message"
                        ? "bg-blue-100 dark:bg-blue-900/30"
                        : "bg-green-100 dark:bg-green-900/30"
                    }`}
                  >
                    {activity.type === "message" ? (
                      <HiMail
                        className={`w-4 h-4 ${
                          activity.type === "message"
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-green-600 dark:text-green-400"
                        }`}
                      />
                    ) : (
                      <HiChatAlt className="w-4 h-4 text-green-600 dark:text-green-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {activity.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDate(activity.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <HiTrendingUp className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No recent activity
              </p>
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={fadeInUp} className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Quick Actions
            </h2>
            <HiUsers className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors duration-200">
              <div className="flex items-center space-x-3">
                <HiCollection className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Add New Project
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Showcase your latest work
                  </p>
                </div>
              </div>
            </button>

            <button className="w-full text-left p-3 rounded-lg bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-200">
              <div className="flex items-center space-x-3">
                <HiChatAlt className="w-5 h-5 text-green-600 dark:text-green-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Review Testimonials
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Approve pending testimonials
                  </p>
                </div>
              </div>
            </button>

            <button className="w-full text-left p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200">
              <div className="flex items-center space-x-3">
                <HiMail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Check Messages
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {stats.unreadMessages} unread messages
                  </p>
                </div>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
