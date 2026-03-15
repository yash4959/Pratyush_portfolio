"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Pratyush demonstrates exceptional problem-solving abilities and a rare combination of technical depth and creative thinking. His work on embedded systems projects shows remarkable maturity for his academic level.",
    author: "Professor",
    role: "Electronics Department",
    initials: "PD",
  },
  {
    quote: "A driven individual who consistently pushes boundaries. His contributions to our hackathon team were invaluable - he brings both technical skills and innovative ideas to every project.",
    author: "Team Lead",
    role: "IESA Hackathon",
    initials: "TL",
  },
  {
    quote: "His design sensibility combined with engineering knowledge creates unique perspectives. Pratyush approaches every challenge with enthusiasm and delivers quality work consistently.",
    author: "Collaborator",
    role: "Project Partner",
    initials: "CP",
  },
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-32 px-6 bg-[#0A0A0A]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-[#E63946] font-heading text-xl tracking-widest">08 / VOICES</span>
          <h2 className="font-heading text-5xl md:text-7xl mt-4 text-[#F5F5F5]">
            TESTIMONIALS
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              <div className="bg-[#1F1F1F] p-8 h-full relative overflow-hidden">
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-[#E63946] mb-6" />
                
                {/* Quote text */}
                <p className="text-[#888888] font-body leading-relaxed mb-8 relative z-10">
                  {'"'}{testimonial.quote}{'"'}
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 bg-[#E63946] flex items-center justify-center">
                    <span className="font-heading text-lg text-[#F5F5F5]">{testimonial.initials}</span>
                  </div>
                  <div>
                    <p className="font-heading text-lg text-[#F5F5F5]">{testimonial.author}</p>
                    <p className="text-[#888888] font-body text-sm">{testimonial.role}</p>
                  </div>
                </div>
                
                {/* Hover effect */}
                <div className="absolute inset-0 border border-transparent group-hover:border-[#E63946] transition-colors duration-300" />
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#E63946] transform rotate-45 translate-x-16 -translate-y-16 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
