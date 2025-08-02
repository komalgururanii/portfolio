import React from "react";
import { motion } from "framer-motion";
import { HiCollection } from "react-icons/hi";

const AdminProjects = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Projects
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your portfolio projects
          </p>
        </div>
        <button className="btn-primary">Add Project</button>
      </div>

      <div className="card p-8 text-center">
        <HiCollection className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Projects Management
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          This section will allow you to add, edit, and manage your portfolio
          projects.
        </p>
      </div>
    </motion.div>
  );
};

export default AdminProjects;
