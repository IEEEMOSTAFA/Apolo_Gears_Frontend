"use client"
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import { useRef } from "react"

// ✅ Component-এর বাইরে রাখো — একবারই তৈরি হবে, server ও client-এ same থাকবে
const speedLines = [
  { id: 0, top: "20%", width: "45%",  left: "-10%" },
  { id: 1, top: "29%", width: "62%",  left: "-12%" },
  { id: 2, top: "38%", width: "53%",  left: "-14%" },
  { id: 3, top: "47%", width: "63%",  left: "-16%" },
  { id: 4, top: "56%", width: "38%",  left: "-18%" },
  { id: 5, top: "65%", width: "55%",  left: "-20%" },
  { id: 6, top: "74%", width: "48%",  left: "-22%" },
  { id: 7, top: "83%", width: "66%",  left: "-24%" },
]

const lineVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: (i: number) => ({
    scaleX: 1,
    opacity: [0, 0.6, 0],
    transition: {
      delay: 0.6 + i * 0.08,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
}

export default function MotionCar() {
  const ref = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 20,
  })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-zinc-950 overflow-hidden">

      {/* Background ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.4 }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[40%] bg-orange-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[40%] h-[20%] bg-red-500/15 blur-[80px] rounded-full" />
      </motion.div>

      {/* Speed lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {speedLines.map((line) => (
          <motion.div
            key={line.id}
            className="absolute h-px bg-gradient-to-r from-transparent via-orange-400/50 to-transparent origin-left"
            style={{ top: line.top, width: line.width, left: line.left }}
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            custom={line.id}
          />
        ))}
      </div>

      {/* 3D tilt card */}
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-3xl px-6 cursor-none"
        initial={{ opacity: 0, x: -120, skewX: -4 }}
        animate={{ opacity: 1, x: 0, skewX: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <motion.img
          src="/Lamborghini.png"
          alt="Lamborghini"
          className="w-full h-auto drop-shadow-2xl"
          style={{ translateZ: 30 }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        />

        <motion.div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-6 bg-black/60 blur-xl rounded-full"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
        />
      </motion.div>

      <motion.p
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500 text-xs tracking-[0.3em] uppercase"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        Lamborghini · Hover to feel it
      </motion.p>
    </div>
  )
}