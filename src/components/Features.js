"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const FeatureCard = ({ icon, title, description, href, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 border border-white/20"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 3, delay }}
        className="text-6xl mb-4"
      >
        {icon}
      </motion.div>

      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>

      <p className="text-white/80 mb-4 leading-relaxed">{description}</p>

      <Link
        href={href}
        className="inline-block bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-4 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
      >
        Jelajahi →
      </Link>
    </motion.div>
  );
};

const Features = () => {
  const [mounted, setMounted] = useState(false);
  const [dragons, setDragons] = useState([]);

  useEffect(() => {
    setMounted(true);
    // Generate dragons positions only on client side
    const dragonPositions = [...Array(20)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 10 + 5,
      delay: Math.random() * 2,
    }));
    setDragons(dragonPositions);
  }, []);

  const features = [
    {
      icon: "👊",
      title: "Pejuang Epik",
      description:
        "Temukan para petarung legendaris dari seluruh semesta. Dari Saiyan hingga Namekian, jelajahi kekuatan dan cerita mereka yang luar biasa.",
      href: "/characters",
    },
    {
      icon: "🌍",
      title: "Dunia Mistis",
      description:
        "Berpetualang melalui planet-planet dan dimensi yang menakjubkan. Setiap dunia menyimpan rahasia unik dan petualangan yang luar biasa.",
      href: "/planets",
    },
    {
      icon: "⚡",
      title: "Level Kekuatan",
      description:
        "Saksikan kekuatan dan kemampuan luar biasa yang mendefinisikan para pejuang legendaris dan pertempuran epik mereka.",
      href: "/characters",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-purple-700 via-blue-600 to-teal-500 relative overflow-hidden">
      {/* Background Pattern - Only render after mounted */}
      {mounted && (
        <div className="absolute inset-0 opacity-5">
          {dragons.slice(0, 10).map((dragon) => (
            <motion.div
              key={dragon.id}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: dragon.duration,
                delay: dragon.delay,
              }}
              className="absolute text-white text-2xl"
              style={{
                left: `${dragon.left}%`,
                top: `${dragon.top}%`,
              }}
            >
              🐉
            </motion.div>
          ))}
        </div>
      )}

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            🌟 Jelajahi Semesta 🌟
          </h2>
          <p className="text-white/90 text-base max-w-2xl mx-auto">
            Selami dunia Dragon Ball dan temukan segala hal yang membuatnya
            legendaris
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              href={feature.href}
              delay={index * 0.2}
            />
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-full font-bold text-base shadow-2xl"
          >
            ⚡ LEVEL KEKUATAN: MAKSIMUM! ⚡
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
