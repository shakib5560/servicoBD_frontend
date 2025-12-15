"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Heart } from "lucide-react"

export default function Footer() {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      variants={footerVariants}
      className="border-t border-border bg-card/50 backdrop-blur py-12 md:py-16"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {[
            {
              title: "Product",
              links: ["Features", "Pricing", "Security", "Enterprise"],
            },
            {
              title: "Company",
              links: ["About", "Blog", "Careers", "Press"],
            },
            {
              title: "Resources",
              links: ["Help Center", "API Docs", "Community", "Contact"],
            },
            {
              title: "Legal",
              links: ["Privacy", "Terms", "Cookies", "License"],
            },
          ].map((col, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <h4 className="font-semibold text-foreground mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link, i) => (
                  <li key={i}>
                    <Link href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted-foreground text-sm">© 2025 ServicoBD. All rights reserved.</p>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            Made with{" "}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
            >
              <Heart className="w-4 h-4 fill-destructive text-destructive" />
            </motion.span>{" "}
            in Dhaka
          </div>
        </motion.div>
      </div>
    </motion.footer>
  )
}
