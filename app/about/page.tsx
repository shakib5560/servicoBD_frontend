"use client"

import { motion } from "framer-motion"
import AboutHero from "@/components/about/about-hero"
import MissionSection from "@/components/about/mission-section"
import FeaturesGrid from "@/components/about/features-grid"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

export default function AboutPage() {
  return (
    <motion.main
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <AboutHero />
      <MissionSection />
      <FeaturesGrid />
    </motion.main>
  )
}
