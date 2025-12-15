"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import Image from "next/image";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto px-4 ">
        <div className="flex items-center justify-between">
          <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="relative w-32 h-12 md:w-48 md:h-20 lg:w-64 lg:h-24">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#" className="text-foreground hover:text-primary transition-smooth">
              Services
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-smooth">
              About
            </Link>
            <Link href="#" className="text-foreground hover:text-primary transition-smooth">
              Contact
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-smooth"
            >
              Login
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-smooth glow-primary"
            >
              List your Business
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: mobileMenuOpen ? 1 : 0, height: mobileMenuOpen ? "auto" : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <nav className="flex flex-col gap-4 py-4 border-t border-border">
            <Link href="#" className="text-foreground">
              Services
            </Link>
            <Link href="#" className="text-foreground">
              About
            </Link>
            <Link href="#" className="text-foreground">
              Contact
            </Link>
            <div className="flex gap-2 pt-2">
              <button className="flex-1 px-4 py-2 rounded-full border-2 border-primary text-primary font-semibold">
                Login
              </button>
              <button className="flex-1 px-4 py-2 rounded-full bg-primary text-primary-foreground font-semibold">
                Join as a Professional
              </button>
            </div>
          </nav>
        </motion.div>
      </div>
    </motion.header>
  )
}
