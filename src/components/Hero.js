"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="relative text-white py-16 px-4 overflow-hidden"
      style={{
        backgroundImage: "url('/logo.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="container mx-auto text-center relative z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold mb-6 drop-shadow-lg text-yellow-400">
            SEMESTA INDONESIA
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg mb-8 max-w-2xl mx-auto drop-shadow-md leading-relaxed"
        >
          🌟 Temukan para pejuang legendaris, planet-planet mistis, dan
          petualangan epik yang mendefinisikan semesta Dragon Ball! 🌟
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="space-y-4 sm:space-y-0 sm:space-x-6 sm:flex sm:justify-center sm:items-center"
        >
          <Link
            href="/characters"
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 px-6 py-3 rounded-full font-bold transition-all duration-300 inline-block transform hover:scale-105 shadow-lg"
          >
            <span className="flex items-center justify-center">
              👊 Jelajahi Karakter
            </span>
          </Link>

          <Link
            href="/planets"
            className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 px-6 py-3 rounded-full font-bold transition-all duration-300 inline-block transform hover:scale-105 shadow-lg"
          >
            <span className="flex items-center justify-center">
              🌍 Temukan Planet
            </span>
          </Link>
        </motion.div>

        {/* Power Level Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 p-4 bg-black/30 rounded-xl backdrop-blur-sm border border-yellow-400/30"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-xl font-bold text-yellow-400 mb-2"
          >
            ⚡ LEVEL KEKUATAN: LEBIH DARI 9000! ⚡
          </motion.div>
          <p className="text-base opacity-90">
            Bergabunglah dalam petualangan Dragon Ball terbaik
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
