"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { MagneticButton } from "@/components/magnetic-button"

export function HeroSection() {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Animated orbit elements */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute w-[600px] h-[600px] border border-[#2A2A2A] rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] border border-[#2A2A2A] rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[200px] h-[200px] border border-[#2A2A2A] rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Orbiting dots */}
        <motion.div
          className="absolute w-3 h-3 bg-[#E63946] rounded-full"
          style={{ offsetPath: "path('M 0 0 m -300, 0 a 300,300 0 1,0 600,0 a 300,300 0 1,0 -600,0')" }}
          animate={{ offsetDistance: ["0%", "100%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-2 h-2 bg-[#F5F5F5] rounded-full"
          style={{ offsetPath: "path('M 0 0 m -200, 0 a 200,200 0 1,0 400,0 a 200,200 0 1,0 -400,0')" }}
          animate={{ offsetDistance: ["0%", "100%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight text-balance">
              <span className="text-[#F5F5F5]">PRATYUSH</span>
              <br />
              <span className="text-[#E63946]">MAHESHWARI</span>

            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-[#888888] font-body max-w-md"
          >
            Robotics | AI | Embedded Systems | Visual Design
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex gap-4"
          >
            <MagneticButton cursorText="VIEW">
              <a 
                href="#projects" 
                className="inline-flex items-center justify-center px-8 py-4 bg-[#E63946] text-[#F5F5F5] font-heading text-lg tracking-wider hover:bg-[#c72836] transition-colors"
              >
                VIEW WORK
              </a>
            </MagneticButton>
            <MagneticButton cursorText="CONTACT">
              <a 
                href="#connect" 
                className="inline-flex items-center justify-center px-8 py-4 border border-[#F5F5F5] text-[#F5F5F5] font-heading text-lg tracking-wider hover:bg-[#F5F5F5] hover:text-[#0A0A0A] transition-colors"
              >
                CONNECT
              </a>
            </MagneticButton>
          </motion.div>
        </div>
        
        {/* Right - Portrait placeholder with animated border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative">
            <motion.div
              className="absolute -inset-4 border border-[#E63946] opacity-50"
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 10, repeat: Infinity }}
            />
            <motion.div
              className="absolute -inset-8 border border-[#2A2A2A]"
              animate={{ rotate: [0, -3, 0, 3, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <div className="w-64 h-80 md:w-80 md:h-96 bg-[#1F1F1F] relative overflow-hidden">
              <div className="absolute inset-0">
                <Image 
                  src="/profile.jpg" 
                  alt="Pratyush Maheshwari" 
                  fill 
                  className="object-cover"
                  priority
                />
              </div>
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-[#888888] rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1 h-2 bg-[#E63946] rounded-full"
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}
