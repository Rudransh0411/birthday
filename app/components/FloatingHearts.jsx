"use client";
import { motion } from "framer-motion";

export default function FloatingHearts() {
  const hearts = Array.from({ length: 20 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: "100vh",
            x: Math.random() * window.innerWidth,
            opacity: 0.7,
            scale: Math.random() * 0.8 + 0.5,
          }}
          animate={{
            y: ["100vh", "-10vh"],
            x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
            opacity: [0.8, 0.5, 0.8],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute text-pink-400 text-4xl"
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
