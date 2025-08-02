import React from "react";
import { motion } from "framer-motion";

const LoadingSpinner = ({ color = "orange" }) => {
  const colorClasses = {
    orange: "border-orange-500",
    purple: "border-purple-500",
    blue: "border-blue-500",
  };

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className={`w-16 h-16 border-4 ${colorClasses[color]} border-t-transparent rounded-full`}
    />
  );
};

export default LoadingSpinner;
