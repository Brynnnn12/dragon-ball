"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getCharacterById } from "@/lib/api";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function CharacterDetail() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [selectedTransformation, setSelectedTransformation] = useState(null);

  const {
    data: character,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["character", id],
    queryFn: () => getCharacterById(id),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-gradient-to-br from-orange-400 via-red-500 to-orange-600 flex items-center justify-center">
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
        <main className="flex-1 bg-gradient-to-br from-orange-400 via-red-500 to-orange-600 flex items-center justify-center">
          <div className="text-white text-center">
            <h2 className="text-2xl font-bold mb-4">
              Karakter tidak ditemukan
            </h2>
            <button
              onClick={() => router.push("/characters")}
              className="bg-white text-orange-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Kembali ke Daftar Karakter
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
      <main className="flex-1 bg-gradient-to-br from-orange-400 via-red-500 to-orange-600">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => router.push("/characters")}
            className="flex items-center space-x-2 text-white mb-8 hover:text-yellow-200 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            <span>Kembali ke Daftar Karakter</span>
          </motion.button>

          {character && (
            <div className="space-y-8">
              {/* Main Character Layout - Image Left, Details Right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="lg:flex lg:min-h-[700px]">
                  {/* Left Side - Character Image & Transformations */}
                  <div className="lg:w-1/2 bg-gradient-to-br from-yellow-100 via-orange-100 to-red-100 p-6 relative overflow-hidden">
                    {/* Super Saiyan Energy Effect */}
                    <div className="absolute inset-0 pointer-events-none">
                      <motion.div
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.2, 0.6, 0.2],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute inset-0 bg-gradient-radial from-yellow-400/40 via-orange-400/20 to-transparent"
                      />
                    </div>

                    {/* Character Image */}
                    <div className="flex justify-center mb-6">
                      <motion.img
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        whileHover={{
                          scale: 1.05,
                          filter:
                            "brightness(1.15) drop-shadow(0 0 30px rgba(255, 215, 0, 0.8)) saturate(1.2)",
                          transition: { duration: 0.4 },
                        }}
                        src={selectedTransformation?.image || character.image}
                        alt={selectedTransformation?.name || character.name}
                        className="w-full max-w-md h-auto max-h-[400px] object-contain rounded-2xl shadow-2xl relative z-10 transition-all duration-500"
                        style={{
                          filter: selectedTransformation
                            ? "drop-shadow(0 0 25px rgba(255, 215, 0, 0.6)) saturate(1.1)"
                            : "drop-shadow(0 0 15px rgba(0, 0, 0, 0.3))",
                        }}
                      />
                    </div>

                    {/* Power Level Indicator */}
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        boxShadow: [
                          "0 0 20px rgba(255, 215, 0, 0.5)",
                          "0 0 30px rgba(255, 215, 0, 0.8)",
                          "0 0 20px rgba(255, 215, 0, 0.5)",
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="absolute top-6 right-6 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-2xl z-20"
                    >
                      ⚡ {selectedTransformation?.ki || character.ki}
                    </motion.div>

                    {/* Transformations Section */}
                    {character.transformations &&
                      character.transformations.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.6 }}
                          className="relative z-10"
                        >
                          <motion.h3 className="text-2xl font-bold text-center mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                            🔥 Transformasi 🔥
                          </motion.h3>

                          {/* Reset Button */}
                          <div className="mb-4 text-center">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setSelectedTransformation(null)}
                              className={`px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 shadow-lg ${
                                !selectedTransformation
                                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-orange-300"
                                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                              }`}
                            >
                              🌟 Normal
                            </motion.button>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            {character.transformations
                              .filter(
                                (transformation) =>
                                  transformation.name && transformation.image
                              )
                              .map((transformation, index) => (
                                <motion.div
                                  key={transformation.id}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{
                                    duration: 0.5,
                                    delay: 0.7 + index * 0.1,
                                  }}
                                  whileHover={{
                                    scale: 1.03,
                                    y: -3,
                                    transition: { duration: 0.2 },
                                  }}
                                  className={`cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
                                    selectedTransformation?.id ===
                                    transformation.id
                                      ? "ring-3 ring-yellow-400 shadow-lg shadow-yellow-300/50"
                                      : "shadow-md hover:shadow-lg"
                                  }`}
                                  onClick={() =>
                                    setSelectedTransformation(transformation)
                                  }
                                >
                                  <div className="relative ">
                                    <img
                                      src={transformation.image}
                                      alt={transformation.name}
                                      className="w-full h-24 object-contain p-2"
                                    />

                                    {/* Selected Glow Effect */}
                                    {selectedTransformation?.id ===
                                      transformation.id && (
                                      <motion.div
                                        animate={{
                                          opacity: [0.2, 0.5, 0.2],
                                          scale: [1, 1.05, 1],
                                        }}
                                        transition={{
                                          duration: 2,
                                          repeat: Infinity,
                                        }}
                                        className="absolute inset-0 bg-gradient-radial from-yellow-400/30 to-transparent"
                                      />
                                    )}

                                    {/* Info Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                                      <h4 className="text-white font-bold text-xs truncate">
                                        {transformation.name}
                                      </h4>
                                      <p className="text-yellow-200 text-xs">
                                        Ki: {transformation.ki}
                                      </p>
                                    </div>
                                  </div>
                                </motion.div>
                              ))}
                          </div>
                        </motion.div>
                      )}
                  </div>

                  {/* Right Side - Character Details */}
                  <div className="lg:w-1/2 p-8 bg-gradient-to-br from-orange-100 via-red-100 to-orange-200">
                    {/* Character Name */}
                    <motion.h1
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="text-4xl lg:text-5xl font-bold mb-8 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent"
                    >
                      {selectedTransformation?.name || character.name}
                    </motion.h1>

                    {/* Character Details Grid - 2 Columns */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="grid grid-cols-2 gap-4 max-h-[500px] overflow-y-auto"
                    >
                      {/* Ki Power */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4 border-l-4 border-yellow-500 shadow-md hover:shadow-lg transition-all"
                      >
                        <h3 className="text-sm font-semibold text-yellow-800 mb-2 flex items-center">
                          ⚡ Ki
                        </h3>
                        <p className="text-xl font-bold text-orange-600">
                          {selectedTransformation?.ki || character.ki}
                        </p>
                      </motion.div>

                      {/* Max Ki */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-4 border-l-4 border-red-500 shadow-md hover:shadow-lg transition-all"
                      >
                        <h3 className="text-sm font-semibold text-red-800 mb-2 flex items-center">
                          🔥 Max Ki
                        </h3>
                        <p className="text-xl font-bold text-red-600">
                          {character.maxKi}
                        </p>
                      </motion.div>

                      {/* Race */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border-l-4 border-blue-500 shadow-md hover:shadow-lg transition-all"
                      >
                        <h3 className="text-sm font-semibold text-blue-800 mb-2 flex items-center">
                          👥 Ras
                        </h3>
                        <p className="text-lg font-bold text-blue-600">
                          {character.race}
                        </p>
                      </motion.div>

                      {/* Gender */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg p-4 border-l-4 border-green-500 shadow-md hover:shadow-lg transition-all"
                      >
                        <h3 className="text-sm font-semibold text-green-800 mb-2 flex items-center">
                          👤 Gender
                        </h3>
                        <p className="text-lg font-bold text-green-600">
                          {character.gender}
                        </p>
                      </motion.div>

                      {/* Affiliation */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500 shadow-md hover:shadow-lg transition-all"
                      >
                        <h3 className="text-sm font-semibold text-purple-800 mb-2 flex items-center">
                          🛡️ Afiliasi
                        </h3>
                        <p className="text-lg font-bold text-purple-600 truncate">
                          {character.affiliation || "Tidak diketahui"}
                        </p>
                      </motion.div>

                      {/* Origin Planet */}
                      {character.originPlanet && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 1.0 }}
                          className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-4 border-l-4 border-indigo-500 shadow-md hover:shadow-lg transition-all"
                        >
                          <h3 className="text-sm font-semibold text-indigo-800 mb-2 flex items-center">
                            🌍 Planet
                          </h3>
                          <p className="text-lg font-bold text-indigo-600">
                            {character.originPlanet.name}
                            {character.originPlanet.isDestroyed && (
                              <span className="block text-red-500 text-xs font-normal mt-1">
                                (Hancur)
                              </span>
                            )}
                          </p>
                        </motion.div>
                      )}
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Description Section */}
              {character.description && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                  className="bg-gradient-to-br from-orange-100 via-yellow-100 to-red-100 rounded-3xl shadow-2xl p-8 border border-orange-200"
                >
                  <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl font-bold text-gray-800 mb-6 flex items-center"
                  >
                    📖 Deskripsi Karakter
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-gray-700 leading-relaxed text-lg"
                  >
                    {character.description}
                  </motion.p>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
