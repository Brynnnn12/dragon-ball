"use client";

import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-gray-900 via-orange-900 to-red-900 text-white p-6 mt-auto relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-4 left-10 text-3xl">🐉</div>
        <div className="absolute bottom-4 right-10 text-2xl">⚡</div>
      </div>

      <div className="container mx-auto text-center relative z-10">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-4"
        >
          <div className="flex justify-center items-center space-x-2 mb-3">
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="text-2xl"
            >
              🐉
            </motion.span>
            <h3 className="text-lg font-bold text-yellow-400">
              DRAGON BALL SEMESTA
            </h3>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-xl"
            >
              ⚡
            </motion.span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="space-y-2"
        >
          <p className="text-orange-200 text-sm">
            &copy; 2025 Dragon Ball Semesta Indonesia. Semua hak dilindungi.
          </p>
          <p className="text-xs text-orange-300">
            Dibuat dengan ❤️ untuk penggemar Dragon Ball di seluruh dunia 🌟
          </p>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-xs text-yellow-400 font-semibold mt-3"
          >
            "Kekuatan datang sebagai respons terhadap kebutuhan, bukan
            keinginan" - Goku
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-6 flex justify-center space-x-4 text-2xl"
        >
          <motion.span
            whileHover={{ scale: 1.3, rotate: 15 }}
            className="cursor-pointer"
          >
            🔥
          </motion.span>
          <motion.span
            whileHover={{ scale: 1.3, rotate: -15 }}
            className="cursor-pointer"
          >
            ⚡
          </motion.span>
          <motion.span whileHover={{ scale: 1.3 }} className="cursor-pointer">
            ✨
          </motion.span>
          <motion.span
            whileHover={{ scale: 1.3, rotate: 15 }}
            className="cursor-pointer"
          >
            💫
          </motion.span>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
