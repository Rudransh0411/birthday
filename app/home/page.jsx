"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [balloonCount, setBalloonCount] = useState(5);
  const router = useRouter();

  // 🪁 Adjust balloon count dynamically
  useEffect(() => {
    const updateBalloonCount = () => {
      setBalloonCount(window.innerWidth >= 768 ? 20 : 5);
    };
    updateBalloonCount();
    window.addEventListener("resize", updateBalloonCount);
    return () => window.removeEventListener("resize", updateBalloonCount);
  }, []);

  // 🎈 Floating balloon component
  const Balloon = ({ color, delay = 0, x = 0 }) => (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, bottom: "-10%", zIndex: 5 }}
      animate={{
        y: ["0%", "-110vh"], // float upward
        x: [0, 10, -10, 0],
        rotate: [0, 10, -10, 0],
      }}
      transition={{
        duration: 10 + Math.random() * 5,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      <div
        className={`w-[60px] h-[80px] bg-gradient-to-b ${color} rounded-full shadow-lg shadow-purple-400/30`}
      />
    </motion.div>
  );

  const balloonColors = [
    "from-red-400 to-red-500",
    "from-blue-400 to-blue-500",
    "from-green-400 to-green-600",
    "from-yellow-400 to-yellow-600",
    "from-purple-400 to-purple-600",
    "from-pink-400 to-pink-600",
  ];

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* 🎈 Floating Balloons */}
      {Array.from({ length: balloonCount }, (_, i) => {
        const colorIndex = i % balloonColors.length;
        const xPosition = (100 / balloonCount) * i;
        return (
          <Balloon
            key={i}
            color={balloonColors[colorIndex]}
            delay={i * 0.3}
            x={xPosition}
          />
        );
      })}

      {/* ✨ Main Content */}
      <motion.div
        className="text-center z-10"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.5,
          type: "spring",
          stiffness: 200,
          damping: 10,
        }}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mb-4">
          Happy Birthday
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-6">
          Madam Jii 💕
        </h2>

        {/* 🩷 Text below */}
        <p className="text-xl md:text-2xl text-purple-300 mb-8">
          🎉 It’s your special day! 🎉
        </p>

        {/* 💖 Animated Button */}
        <motion.button
          onClick={() => router.push("/letter")}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              "0 0 10px #f472b6",
              "0 0 20px #f472b6",
              "0 0 10px #f472b6",
            ],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-2 px-8 py-3 text-lg font-semibold text-white rounded-full bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg"
        >
          💖 Click Here 💖
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
