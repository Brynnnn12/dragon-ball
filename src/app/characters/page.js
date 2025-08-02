"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { getAllCharactersComplete } from "@/lib/api";
import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CharactersPage() {
  const [animationValues, setAnimationValues] = useState([]);

  const {
    data: charactersData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["allCharacters"],
    queryFn: getAllCharactersComplete,
  });

  // Generate random animation values on client side only
  useEffect(() => {
    if (charactersData?.items) {
      const values = charactersData.items.map(() => ({
        x: Math.random() * 100 - 50,
        y: Math.random() * 30 - 15,
        rotate: Math.random() * 10 - 5,
        scale: 0.95 + Math.random() * 0.1,
      }));
      setAnimationValues(values);
    }
  }, [charactersData]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-500 to-orange-600 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-white border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-500 to-orange-600 flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Error loading characters</h2>
          <p>{error.message}</p>
        </div>
      </div>
    );
  }

  const characters = charactersData?.items || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-orange-400 via-red-500 to-orange-600">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              Dragon Ball Characters
            </h1>
            <p className="text-xl text-orange-100">
              Temukan semua karakter favorit Anda dari dunia Dragon Ball!
            </p>
            <p className="text-orange-200 mt-2">
              Total: {characters.length} karakter
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {characters.map((character, index) => (
              <motion.div
                key={character.id}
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
                className="group"
              >
                <Link href={`/characters/${character.id}`}>
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
                    {/* Image Container - tinggi diperbesar untuk full body */}
                    <div className="relative h-96 overflow-hidden">
                      <motion.img
                        whileHover={{
                          scale: 1.05,
                          transition: { duration: 0.3 },
                        }}
                        src={character.image}
                        alt={character.name}
                        className="w-full h-full object-contain bg-gradient-to-br from-orange-100 to-red-100"
                      />

                      {/* Gradient overlay hanya di bottom untuk info */}
                      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/80 to-transparent" />

                      {/* Character info overlay */}
                      <div className="absolute bottom-2 left-4 right-4 text-white">
                        <h3 className="text-lg font-bold mb-1 drop-shadow-lg">
                          {character.name}
                        </h3>
                        <p className="text-orange-200 text-sm font-medium">
                          {character.race}
                        </p>
                      </div>

                      {/* Power indicator */}
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                        Ki: {character.ki}
                      </div>
                    </div>

                    {/* Stats section */}
                    <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50">
                      <div className="flex justify-between items-center">
                        <div className="text-center flex-1">
                          <div className="text-xs text-gray-600 mb-1">
                            Ki Power
                          </div>
                          <div className="text-sm font-bold text-orange-600">
                            {character.ki}
                          </div>
                        </div>
                        <div className="w-px h-8 bg-gray-300 mx-2"></div>
                        <div className="text-center flex-1">
                          <div className="text-xs text-gray-600 mb-1">
                            Max Ki
                          </div>
                          <div className="text-sm font-bold text-red-600">
                            {character.maxKi}
                          </div>
                        </div>
                      </div>
                    </div>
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
              className="inline-block bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-100 transition-colors shadow-lg"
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
