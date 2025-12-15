"use client"

import { motion } from "framer-motion"
import { Star, MapPin } from "lucide-react"

const services = [
  {
    id: 1,
    name: "Premium Hair & Service",
    rating: 4.8,
    distance: "0.5 km",
    badge: "TOP RATED",
    image: "/barber-shop.png",
  },
  {
    id: 2,
    name: "Expert Services",
    rating: 4.6,
    distance: "1.2 km",
    badge: "VERIFIED",
    image: "/abstract-services-network.png",
  },
  {
    id: 3,
    name: "Professional Repair",
    rating: 4.9,
    distance: "0.8 km",
    badge: "TRUSTED",
    image: "/under-repair.png",
  },
  {
    id: 4,
    name: "Elite Solutions",
    rating: 4.7,
    distance: "1.5 km",
    badge: "POPULAR",
    image: "/solutions-abstract.png",
  },
]

export default function ServiceGrid() {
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
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Recommended Services</h3>
        <p className="text-muted-foreground">Top-rated providers near you</p>
      </motion.div>

      <div className="space-y-4">
        {services.map((service) => (
          <motion.div
            key={service.id}
            variants={itemVariants}
            whileHover={{ x: 4, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
            className="bg-card rounded-xl border border-border p-4 md:p-6 hover:border-primary/30 transition-smooth cursor-pointer"
          >
            <div className="flex gap-4 items-center">
              <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-cyan-400" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="font-semibold text-foreground text-base md:text-lg">{service.name}</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-accent" />
                      {service.distance}
                    </div>
                  </div>
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full whitespace-nowrap"
                  >
                    {service.badge}
                  </motion.span>
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(service.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                  <span className="ml-2 font-semibold text-foreground">{service.rating}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-smooth whitespace-nowrap"
              >
                View
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
