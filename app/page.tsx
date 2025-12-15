"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Categories from "@/components/categories"
import ServiceGrid from "@/components/service-grid"
import MapSection from "@/components/map-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
    
      <Hero />
      <Categories />
      <div className="grid lg:grid-cols-3 gap-8 container mx-auto px-4 py-16 lg:py-24">
        <div className="lg:col-span-2">
          <ServiceGrid />
        </div>
        <div className="lg:col-span-1">
          <MapSection />
        </div>
      </div>
  
    </main>
  )
}
