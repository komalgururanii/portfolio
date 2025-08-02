import React from "react";
import { motion } from "framer-motion";
import { HiChatAlt } from "react-icons/hi";

const AdminTestimonials = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Testimonials
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Review and manage testimonials
          </p>
        </div>
      </div>

      <div className="card p-8 text-center">
        <HiChatAlt className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Testimonials Management
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          This section will allow you to review, approve, and manage client
          testimonials.
        </p>
      </div>
    </motion.div>
  );
};

export default AdminTestimonials;
