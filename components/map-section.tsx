"use client"

import { motion } from "framer-motion"
import { MapPin } from "lucide-react"

export default function MapSection() {
  const pins = [
    { x: "20%", y: "30%" },
    { x: "60%", y: "40%" },
    { x: "40%", y: "70%" },
    { x: "75%", y: "60%" },
    { x: "55%", y: "20%" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-32"
    >
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-2xl font-bold text-foreground">Service Locations</h3>
          <p className="text-sm text-muted-foreground mt-1">Available in your area</p>
        </div>

        <div className="relative h-96 bg-gradient-to-br from-muted/30 to-muted/10 overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />

          {/* Map background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

          {/* Location pins */}
          {pins.map((pin, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              animate={{ y: [0, -8, 0] }}
              animationDuration="3s"
              className="absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{
                left: pin.x,
                top: pin.y,
              }}
            >
              <div className="relative w-full h-full">
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: idx * 0.2 }}
                  className="absolute inset-0 bg-accent/20 rounded-full blur-md"
                />
                <div className="absolute inset-2 bg-accent rounded-full flex items-center justify-center shadow-lg">
                  <MapPin className="w-5 h-5 text-accent-foreground" />
                </div>
              </div>
            </motion.div>
          ))}

          {/* Center focus dot */}
          <motion.div
            animate={{ scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-lg"
          />
        </div>

        {/* Stats */}
        <div className="p-6 border-t border-border grid grid-cols-3 gap-4">
          {[
            { label: "Coverage", value: "Dhaka" },
            { label: "Locations", value: "50+" },
            { label: "Active", value: "24/7" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-lg font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
