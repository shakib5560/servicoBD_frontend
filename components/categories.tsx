"use client"

import { motion } from "framer-motion"
import { ShoppingBag, Package, Truck, Wrench, Heart, Calendar } from "lucide-react"

const categories = [
  { icon: ShoppingBag, label: "Shopping", color: "from-blue-400 to-blue-600" },
  { icon: Package, label: "Products", color: "from-teal-400 to-teal-600" },
  { icon: Truck, label: "Shipping", color: "from-cyan-400 to-cyan-600" },
  { icon: Wrench, label: "Repair", color: "from-emerald-400 to-emerald-600" },
  { icon: Heart, label: "Doctors", color: "from-pink-400 to-pink-600" },
  { icon: Calendar, label: "Events", color: "from-purple-400 to-purple-600" },
]

export default function Categories() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-16 md:py-24 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Browse Categories</h3>
        <p className="text-muted-foreground">Everything organized for your convenience</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6"
      >
        {categories.map((category, idx) => {
          const Icon = category.icon
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.05 }}
              className="group cursor-pointer"
            >
              <div className="bg-card rounded-2xl p-6 md:p-8 border border-border group-hover:border-primary/30 transition-smooth flex flex-col items-center gap-4 text-center">
                <div
                  className={`bg-gradient-to-br ${category.color} p-4 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <span className="font-semibold text-foreground group-hover:text-primary transition-smooth text-sm md:text-base">
                  {category.label}
                </span>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
