"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { getAllPlanetsComplete } from "@/lib/api";
import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PlanetsPage() {
  const [animationValues, setAnimationValues] = useState([]);

  const {
    data: planetsData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["allPlanets"],
    queryFn: getAllPlanetsComplete,
  });

  // Generate random animation values on client side only
  useEffect(() => {
    if (planetsData?.items) {
      const values = planetsData.items.map(() => ({
        x: Math.random() * 100 - 50,
        y: Math.random() * 30 - 15,
        rotate: Math.random() * 10 - 5,
        scale: 0.95 + Math.random() * 0.1,
      }));
      setAnimationValues(values);
    }
  }, [planetsData]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-gradient-to-br from-purple-400 via-blue-500 to-indigo-600 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-white border-t-transparent rounded-full"
          />
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-gradient-to-br from-purple-400 via-blue-500 to-indigo-600 flex items-center justify-center">
          <div className="text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Error loading planets</h2>
            <p>{error.message}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const planets = planetsData?.items || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-purple-400 via-blue-500 to-indigo-600">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              Dragon Ball Planets
            </h1>
            <p className="text-xl text-purple-100">
              Jelajahi planet-planet menakjubkan di alam semesta Dragon Ball!
            </p>
            <p className="text-purple-200 mt-2">
              Total: {planets.length} planet
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {planets.map((planet, index) => (
              <motion.div
                key={planet.id}
                initial={{
                  opacity: 0,
                  x: animationValues[index]?.x || 0,
                  y: animationValues[index]?.y || 0,
                  rotate: animationValues[index]?.rotate || 0,
                  scale: animationValues[index]?.scale || 1,
                }}
                animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 12) * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  scale: 1.05,
                  rotate: 2,
                  transition: { duration: 0.2 },
                }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              >
                <Link href={`/planets/${planet.id}`}>
                  <div className="relative">
                    <img
                      src={planet.image}
                      alt={planet.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold">{planet.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            planet.isDestroyed ? "bg-red-500" : "bg-green-500"
                          }`}
                        />
                        <p className="text-purple-200">
                          {planet.isDestroyed ? "Hancur" : "Masih Utuh"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Status</span>
                      <span
                        className={`text-sm font-semibold ${
                          planet.isDestroyed ? "text-red-600" : "text-green-600"
                        }`}
                      >
                        {planet.isDestroyed ? "Destroyed" : "Active"}
                      </span>
                    </div>
                    {planet.description && (
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                        {planet.description}
                      </p>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Back to Home */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <Link
              href="/"
              className="inline-block bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-100 transition-colors shadow-lg"
            >
              Kembali ke Beranda
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
