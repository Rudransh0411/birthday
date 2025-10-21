"use client"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

const random = (min, max) => Math.random() * (max - min) + min

export default function PetalRain() {
  const [petals, setPetals] = useState([])
  const [showText, setShowText] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const petalCount = 40
    const newPetals = Array.from({ length: petalCount }).map(() => ({
      id: Math.random(),
      left: random(0, 100),
      size: random(12, 25),
      duration: random(10, 18),
      delay: random(0, 5),
      sway: random(-60, 60),
      rotate: random(-45, 45),
    }))
    setPetals(newPetals)

    // Show text after 7 seconds
    setTimeout(() => setShowText(true), 7000)

    // Show button after 30 seconds
    const buttonTimer = setTimeout(() => setShowButton(true), 30000)

    return () => clearTimeout(buttonTimer)
  }, [])

  return (
    <motion.div
      className="relative w-screen h-screen bg-gradient-to-b from-pink-100 via-pink-50 to-white overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Falling Petals */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute bg-pink-300 rounded-full opacity-80"
          style={{
            left: `${petal.left}%`,
            top: `-${petal.size * 2}px`, // start above the screen
            width: `${petal.size}px`,
            height: `${petal.size}px`,
          }}
          animate={{
            y: ["-10vh", "110vh"], // fall from top to bottom
            x: [`0px`, `${petal.sway}px`],
            rotate: [0, petal.rotate, -petal.rotate, 0],
          }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: petal.duration,
            delay: petal.delay,
            ease: "linear",
          }}
        />
      ))}

      {/* Center Text */}
      {showText && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 }}
        >
          <h1 className="text-4xl md:text-6xl font-cursive text-pink-700 text-center px-4 leading-snug">
            “If smiles were petals, <br /> you’d be a garden.”
          </h1>
        </motion.div>
      )}

      {/* Animated Button after 10s */}
      {showButton && (
        <motion.div
          className="absolute bottom-10 w-full flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <motion.button
            onClick={() => router.push("/video")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg text-lg animate-pulse"
          >
            Continue 🌸
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  )
}
