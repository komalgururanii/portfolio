import React from "react";
import { motion } from "framer-motion";
import { HiMail } from "react-icons/hi";

const AdminContacts = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Messages
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            View and manage contact messages
          </p>
        </div>
      </div>

      <div className="card p-8 text-center">
        <HiMail className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Contact Messages
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          This section will display all contact form submissions and allow you
          to manage them.
        </p>
      </div>
    </motion.div>
  );
};

export default AdminContacts;
