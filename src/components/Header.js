"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const Header = () => {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 shadow-lg relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-2 left-10 text-2xl">⚡</div>
        <div className="absolute top-2 right-10 text-2xl">�</div>
      </div>

      <div className="container mx-auto flex justify-between items-center relative z-10">
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="text-3xl"
            >
              🐉
            </motion.div>
            <div>
              <h1 className="text-2xl font-bold text-yellow-200 drop-shadow-lg">
                DRAGON BALL
              </h1>
              <p className="text-xs text-yellow-100 -mt-1">Semesta Indonesia</p>
            </div>
          </motion.div>
        </Link>

        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="group relative">
            <motion.span
              whileHover={{ scale: 1.1 }}
              className="font-semibold hover:text-yellow-200 transition-colors duration-300 flex items-center space-x-1"
            >
              <span>🏠</span>
              <span>Beranda</span>
            </motion.span>
            <motion.div
              className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-200"
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </Link>

          <Link href="/characters" className="group relative">
            <motion.span
              whileHover={{ scale: 1.1 }}
              className="font-semibold hover:text-yellow-200 transition-colors duration-300 flex items-center space-x-1"
            >
              <span>👊</span>
              <span>Karakter</span>
            </motion.span>
            <motion.div
              className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-200"
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </Link>

          <Link href="/planets" className="group relative">
            <motion.span
              whileHover={{ scale: 1.1 }}
              className="font-semibold hover:text-yellow-200 transition-colors duration-300 flex items-center space-x-1"
            >
              <span>🌍</span>
              <span>Planet</span>
            </motion.span>
            <motion.div
              className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-200"
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button whileTap={{ scale: 0.9 }} className="text-2xl">
            ⚡
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
