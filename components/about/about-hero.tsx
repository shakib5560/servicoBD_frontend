"use client"

import { motion } from "framer-motion"

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

export default function AboutHero() {
  return (
    <section className="relative px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div variants={titleVariants} className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 inline-flex items-center gap-3">
            About ServicoBD
            <motion.div
              className="text-blue-500"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              ⚙️
            </motion.div>
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-teal-500 mt-4 rounded-full" />
        </motion.div>
        <motion.p className="text-lg text-slate-600 max-w-2xl leading-relaxed" variants={titleVariants}>
          We are committed to revolutionizing the way services are discovered and delivered. Our platform connects you
          with trusted professionals and premium services in your area.
        </motion.p>
      </div>
    </section>
  )
}
