"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getPlanetById } from "@/lib/api";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PlanetDetail() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const {
    data: planet,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["planet", id],
    queryFn: () => getPlanetById(id),
    enabled: !!id,
  });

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
            <h2 className="text-2xl font-bold mb-4">Planet tidak ditemukan</h2>
            <button
              onClick={() => router.push("/planets")}
              className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Kembali ke Daftar Planet
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-purple-400 via-blue-500 to-indigo-600">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => router.push("/planets")}
            className="flex items-center space-x-2 text-white mb-8 hover:text-yellow-200 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            <span>Kembali ke Daftar Planet</span>
          </motion.button>

          {planet && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="md:flex">
                {/* Planet Image */}
                <div className="md:w-1/2 bg-gradient-to-br from-blue-100 to-purple-200 p-8 flex items-center justify-center">
                  <motion.img
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    src={planet.image}
                    alt={planet.name}
                    className="max-w-full max-h-96 object-contain rounded-lg shadow-lg"
                  />
                </div>

                {/* Planet Details */}
                <div className="md:w-1/2 p-8">
                  <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-4xl font-bold text-gray-800 mb-4"
                  >
                    {planet.name}
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="space-y-4"
                  >
                    {/* Description */}
                    {planet.description && (
                      <div className="bg-blue-50 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-blue-800 mb-2">
                          Deskripsi
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          {planet.description}
                        </p>
                      </div>
                    )}

                    {/* Is Destroyed */}
                    <div className="bg-red-50 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-red-800 mb-2">
                        Status Planet
                      </h3>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            planet.isDestroyed ? "bg-red-500" : "bg-green-500"
                          }`}
                        />
                        <p className="text-gray-700">
                          {planet.isDestroyed ? "Hancur" : "Masih Utuh"}
                        </p>
                      </div>
                    </div>

                    {/* Additional Info */}
                    <div className="bg-purple-50 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-purple-800 mb-2">
                        ID Planet
                      </h3>
                      <p className="text-gray-700">{planet.id}</p>
                    </div>

                    {/* Characters from this planet (if available) */}
                    {planet.characters && planet.characters.length > 0 && (
                      <div className="bg-yellow-50 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                          Karakter dari Planet Ini
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {planet.characters.map((character, index) => (
                            <span
                              key={index}
                              className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm"
                            >
                              {character}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
