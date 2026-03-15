"use client"

import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { MagneticButton } from "@/components/magnetic-button"

const posters = [
  { id: 1, title: "RULER", category: "Art", image: "/RULER.jpeg" },
  { id: 2, title: "STRADALE", category: "Art", image: "/STRADALE.jpeg" },
  { id: 3, title: "DEATH", category: "Art", image: "/DEATH.jpeg" },
  { id: 4, title: "CHERRY", category: "Art", image: "/CHERRY.jpeg" },
  { id: 5, title: "SUPERSONIC", category: "Art", image: "/SUPERSONIC.jpeg" },
  { id: 6, title: "BLOOM", category: "Art", image: "/BLOOM.jpeg" },
]

export function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedPoster, setSelectedPoster] = useState<number | null>(null)

  const handlePrev = () => {
    if (selectedPoster !== null) {
      setSelectedPoster(selectedPoster === 0 ? posters.length - 1 : selectedPoster - 1)
    }
  }

  const handleNext = () => {
    if (selectedPoster !== null) {
      setSelectedPoster(selectedPoster === posters.length - 1 ? 0 : selectedPoster + 1)
    }
  }

  return (
    <section id="design" className="py-32 px-6 bg-[#0A0A0A]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-[#E63946] font-heading text-xl tracking-widest">04 / DESIGN</span>
          <h2 className="font-heading text-5xl md:text-7xl mt-4 text-[#F5F5F5]">
            VISUAL DESIGN &<br />POSTER WORK
          </h2>
          <p className="text-[#888888] font-body mt-6 max-w-2xl text-lg leading-relaxed">
            Creative exploration in poster design, typography, and visual communication 
            alongside engineering work. Each piece represents a fusion of technical 
            precision and artistic expression.
          </p>
        </motion.div>

        {/* Poster Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {posters.map((poster, index) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden"
              onClick={() => setSelectedPoster(index)}
              data-cursor-text="VIEW"
            >
              {/* Poster Image */}
              <div className="absolute inset-0 bg-[#1F1F1F] transition-transform duration-500 group-hover:scale-105">
                <Image
                  src={posters[index].image}
                  alt={poster.title}
                  fill
                  className="object-cover transition-all duration-500 saturate-[0.2] group-hover:saturate-100 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-300">
                  <span className="font-heading text-6xl md:text-8xl text-[#2A2A2A] opacity-40">
                    0{poster.id}
                  </span>
                </div>
              </div>
              
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: "inset 0 0 60px rgba(230, 57, 70, 0.3)" }}
              />
              
              {/* Border glow on hover */}
              <div className="absolute inset-0 border-2 border-solid border-transparent group-hover:border-[#E63946] transition-colors duration-300"
                style={{ boxShadow: "0 0 20px rgba(230, 57, 70, 0)" }}
              />
              
              {/* Title overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[#E63946] font-body text-xs md:text-sm">{poster.category}</span>
                <h3 className="font-heading text-lg md:text-2xl text-[#F5F5F5] mt-1">{poster.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedPoster !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0A0A0A]/95 z-50 flex items-center justify-center"
            onClick={() => setSelectedPoster(null)}
          >
            {/* Close button */}
            <button 
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center border border-solid border-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] transition-colors text-[#F5F5F5]"
              onClick={() => setSelectedPoster(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation */}
            <MagneticButton>
              <button 
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-solid border-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] transition-colors text-[#F5F5F5]"
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <button 
                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-solid border-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] transition-colors text-[#F5F5F5]"
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </MagneticButton>

            {/* Poster display */}
            <motion.div
              key={selectedPoster}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl aspect-[3/4] mx-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0 bg-[#1F1F1F] flex items-center justify-center border-2 border-solid border-[#E63946] overflow-hidden">
                <Image
                  src={posters[selectedPoster].image}
                  alt={posters[selectedPoster].title}
                  fill
                  className="object-contain"
                />
                <span className="absolute inset-0 flex items-center justify-center font-heading text-[200px] text-[#2A2A2A] opacity-10 pointer-events-none">
                  0{posters[selectedPoster].id}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0A0A0A] to-transparent">
                <span className="text-[#E63946] font-body">{posters[selectedPoster].category}</span>
                <h3 className="font-heading text-4xl text-[#F5F5F5] mt-2">{posters[selectedPoster].title}</h3>
              </div>
            </motion.div>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#888888] font-heading text-lg">
              {selectedPoster + 1} / {posters.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
