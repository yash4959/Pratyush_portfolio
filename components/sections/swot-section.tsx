"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { TrendingUp, AlertTriangle, Lightbulb, Shield } from "lucide-react"

const swotData = [
  {
    category: "STRENGTHS",
    icon: TrendingUp,
    color: "#E63946",
    items: [
      "Strong foundation in both hardware & software",
      "Academic excellence (9.35+ CGPA)",
      "Hands-on project experience",
      "Creative problem-solving mindset",
      "Multi-disciplinary skills (Engineering + Design)",
    ],
  },
  {
    category: "WEAKNESSES",
    icon: AlertTriangle,
    color: "#888888",
    items: [
      "Limited industry experience",
      "Still building professional network",
      "Early career stage",
      "Balancing multiple interests",
    ],
  },
  {
    category: "OPPORTUNITIES",
    icon: Lightbulb,
    color: "#F5F5F5",
    items: [
      "Growing AI/ML industry demand",
      "Edge AI market expansion",
      "Robotics automation trend",
      "Hackathon recognition potential",
      "Research collaboration possibilities",
    ],
  },
  {
    category: "THREATS",
    icon: Shield,
    color: "#E63946",
    items: [
      "Rapidly evolving technology landscape",
      "Competitive job market",
      "Need for continuous upskilling",
      "Economic uncertainties",
    ],
  },
]

export function SwotSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-32 px-6 bg-[#1F1F1F]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-[#E63946] font-heading text-xl tracking-widest">07 / ANALYSIS</span>
          <h2 className="font-heading text-5xl md:text-7xl mt-4 text-[#F5F5F5]">
            SWOT ANALYSIS
          </h2>
        </motion.div>

        {/* SWOT Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {swotData.map((section, index) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-[#0A0A0A] p-8 overflow-hidden"
            >
              {/* Background letter */}
              <div className="absolute -right-8 -bottom-8 opacity-5">
                <span className="font-heading text-[200px] leading-none" style={{ color: section.color }}>
                  {section.category[0]}
                </span>
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div 
                    className="w-12 h-12 flex items-center justify-center"
                    style={{ backgroundColor: section.color }}
                  >
                    <section.icon className="w-6 h-6" style={{ color: section.color === "#F5F5F5" ? "#0A0A0A" : "#F5F5F5" }} />
                  </div>
                  <h3 className="font-heading text-2xl text-[#F5F5F5]">{section.category}</h3>
                </div>
                
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 + i * 0.05 }}
                      className="flex items-start gap-3 text-[#888888] font-body"
                    >
                      <span className="w-2 h-2 mt-2 flex-shrink-0" style={{ backgroundColor: section.color }} />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              {/* Hover border effect */}
              <div 
                className="absolute inset-0 border-2 border-transparent group-hover:border-current transition-colors duration-300"
                style={{ borderColor: "transparent" }}
              />
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-current"
                style={{ backgroundColor: section.color }}
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : {}}
                transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
