"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search } from "lucide-react"
import { getHero } from "@/lib/api/hero"
 
export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
 
  const [heroMessage, setHeroMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHero() {
      try {
        const data = await getHero();
        setHeroMessage(data.message);
      } catch (error) {
        console.error("Error fetching hero:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchHero();
  }, []);

  // --- Simple Loader ---
  if (loading) {
    return (
      <div className="h-10 w-72 bg-foreground/10 rounded-md animate-pulse" />
    );
  }

  // --- Make dynamic split ---
  const words = heroMessage.trim().split(" ");
  const lastPart = words.slice(-3).join(" "); // dynamic "In One Place"
  const firstPart = words.slice(0, -3).join(" ");


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section className="relative mt-12 min-h-[80vh] bg-gradient-to-br from-background via-background to-accent/5 overflow-hidden pt-20 pb-12 md:pb-24">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="text-center mb-12">
          <motion.div variants={itemVariants} className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm">
              ✨ Dhaka's Ultimate Service Hub
            </span>
          </motion.div>

     <motion.h2
      variants={itemVariants}
      className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance leading-tight"
    >
      {firstPart}{" "}
      <span className="bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
        {lastPart}
      </span>
    </motion.h2>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Discover trusted services, quality products, skilled doctors, and exciting events. Your universal aggregator
            for Dhaka.
          </motion.p>

          {/* Search Bar */}
          <motion.div variants={itemVariants} className="max-w-2xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur group-hover:blur-lg transition-all duration-300" />
              <div className="relative bg-card rounded-2xl p-4 md:p-6 border border-border flex gap-4 items-center">
                <Search className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search for services, products, doctors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-lg"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 md:px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all whitespace-nowrap"
                >
                  Find Near Me
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-4 md:gap-8 mt-12 md:mt-20 max-w-2xl mx-auto"
          >
            {[
              { label: "Active Services", value: "5000+" },
              { label: "Happy Users", value: "50K+" },
              { label: "Cities Covered", value: "1" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-card/50 backdrop-blur border border-border rounded-lg p-4 hover:border-primary/30 transition-smooth"
              >
                <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
