"use client";

import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CounterCard = ({ icon, number, label, delay }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const timer = setInterval(() => {
        setCount((prev) => {
          if (prev < number) {
            return Math.min(prev + Math.ceil(number / 50), number);
          }
          return number;
        });
      }, 50);

      return () => clearInterval(timer);
    }
  }, [isInView, number]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.8 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-gradient-to-br from-orange-500 via-red-500 to-yellow-500 text-white rounded-xl p-6 text-center shadow-2xl relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-2 right-2 text-2xl">{icon}</div>
        <div className="absolute bottom-2 left-2 text-xl rotate-12">{icon}</div>
      </div>

      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2, delay }}
        className="text-4xl mb-2 relative z-10"
      >
        {icon}
      </motion.div>

      <motion.div
        className="text-3xl font-bold mb-2 relative z-10"
        animate={isInView ? { opacity: 1 } : { opacity: 0.5 }}
      >
        {count.toLocaleString()}
        {number === Infinity ? "∞" : ""}
      </motion.div>

      <div className="text-orange-100 font-semibold relative z-10">{label}</div>
    </motion.div>
  );
};

const DragonBallStats = () => {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true });

  const stats = [
    { icon: "👊", number: 58, label: "Pejuang Epik" },
    { icon: "🌍", number: 20, label: "Planet Mistis" },
    { icon: "⚡", number: 9000, label: "Level Kekuatan" },
    { icon: "🐉", number: 7, label: "Dragon Ball" },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-900 via-orange-900 to-red-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 20 }}
          className="absolute top-10 left-10 text-4xl"
        >
          🐉
        </motion.div>
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ repeat: Infinity, duration: 15 }}
          className="absolute bottom-10 right-10 text-4xl"
        >
          ⚡
        </motion.div>
      </div>

      <div className="container mx-auto relative z-10" ref={statsRef}>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h2
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 mb-4"
          >
            ⚡ SEMESTA DALAM ANGKA ⚡
          </motion.h2>
          <p className="text-orange-200 text-base max-w-2xl mx-auto">
            Temukan skala luar biasa dari semesta Dragon Ball dengan statistik
            menakjubkan ini!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <CounterCard
              key={stat.label}
              icon={stat.icon}
              number={stat.number}
              label={stat.label}
              delay={index * 0.2}
            />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-12"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 20px rgba(251, 191, 36, 0.5)",
                "0 0 40px rgba(251, 191, 36, 0.8)",
                "0 0 20px rgba(251, 191, 36, 0.5)",
              ],
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-full font-bold text-base"
          >
            🌟 Bergabunglah dalam Petualangan! 🌟
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DragonBallStats;
