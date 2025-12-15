"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

export default function MissionSection() {
  return (
    <section className="px-4 py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            className="relative h-96 rounded-3xl overflow-hidden shadow-lg"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <Image src="/diverse-team-collaborating-with-technology-in-mode.jpg" alt="Team collaboration" fill className="object-cover" />
          </motion.div>

          {/* Content */}
          <motion.div
            className="space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To create a seamless ecosystem where customers can effortlessly discover, compare, and access
                high-quality services. We believe in empowering both service providers and customers through technology
                and innovation.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">What We Do</h2>
              <p className="text-slate-600 leading-relaxed">
                We aggregate verified service providers, connecting them with customers seeking quality and reliability.
                Our platform offers intelligent recommendations, transparent reviews, and secure booking—all designed to
                make finding the right service simple and trustworthy.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
