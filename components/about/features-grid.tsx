"use client"

import { motion } from "framer-motion"
import { Search, MapPin, Zap } from "lucide-react"

const featureVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const features = [
  {
    icon: Search,
    title: "Universal Search",
    description: "Search across all services, products, and professionals in one place",
  },
  {
    icon: MapPin,
    title: "Local Discovery",
    description: "Find trusted services and providers available near you instantly",
  },
  {
    icon: Zap,
    title: "Tailored Services",
    description: "Personalized recommendations based on your preferences and history",
  },
]

export default function FeaturesGrid() {
  return (
    <section className="px-4 py-16 md:py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-slate-900 mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Key Features
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={featureVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative p-8 rounded-2xl border-2 border-teal-200 bg-white hover:border-teal-400 transition-colors duration-300">
                  <motion.div
                    className="mb-4 inline-flex p-3 bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg"
                    whileHover={{ rotate: 12 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-6 h-6 text-teal-600" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
