"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
}

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const cards = [
    {
      title: "ACADEMIC JOURNEY",
      content: "Pursuing Electronics & Communication Engineering at Pandit Deendayal Energy University with a stellar CGPA of 9.35/10. Simultaneously completing a Minor Degree in Robotics with a perfect 10.0 CGPA, building strong foundations in robotics, AI, and embedded systems."
    },
    {
      title: "PASSION & VISION",
      content: "Deeply passionate about building intelligent systems that bridge the gap between human intention and machine capability. From developing edge AI solutions for industrial applications to creating digital twins for robotic arms, I thrive on solving complex engineering challenges."
    },
    {
      title: "CREATIVE EXTENSION",
      content: "Beyond engineering, I explore visual communication through poster design and typography. This creative pursuit enhances my ability to present technical work effectively and brings a unique designer's perspective to engineering solutions."
    }
  ]

  return (
    <section className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="mb-20">
            <span className="text-[#E63946] font-heading text-xl tracking-widest">01 / ABOUT</span>
            <h2 className="font-heading text-5xl md:text-7xl mt-4 text-[#F5F5F5]">
              THE JOURNEY
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                variants={itemVariants}
                className="group relative"
              >
                <div className="absolute -inset-px bg-gradient-to-b from-[#E63946] to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                <div className="relative bg-[#1F1F1F] p-8 h-full border-t-2 border-solid border-[#E63946]">
                  <span className="text-[#888888] font-body text-sm">0{index + 1}</span>
                  <h3 className="font-heading text-2xl text-[#F5F5F5] mt-4 mb-6">{card.title}</h3>
                  <p className="text-[#888888] font-body leading-relaxed">{card.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Education highlight */}
          <motion.div variants={itemVariants} className="mt-20 grid md:grid-cols-2 gap-8">
            <div className="bg-[#1F1F1F] p-8 border-l-4 border-solid border-[#E63946]">
              <span className="text-[#E63946] font-heading text-lg">B.TECH</span>
              <h3 className="font-heading text-3xl text-[#F5F5F5] mt-2">Electronics & Communication</h3>
              <p className="text-[#888888] font-body mt-2">Pandit Deendayal Energy University</p>
              <p className="text-[#F5F5F5] font-heading text-2xl mt-4">CGPA: 9.35/10</p>
              <p className="text-[#888888] font-body text-sm mt-1">July 2023 - May 2027</p>
            </div>
            <div className="bg-[#1F1F1F] p-8 border-l-4 border-solid border-[#F5F5F5]">
              <span className="text-[#F5F5F5] font-heading text-lg">MINOR DEGREE</span>
              <h3 className="font-heading text-3xl text-[#F5F5F5] mt-2">Robotics</h3>
              <p className="text-[#888888] font-body mt-2">Pandit Deendayal Energy University</p>
              <p className="text-[#E63946] font-heading text-2xl mt-4">CGPA: 10.0/10</p>
              <p className="text-[#888888] font-body text-sm mt-1">July 2024 - May 2027</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
