"use client"

import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { Trophy, Award, Medal } from "lucide-react"

const achievements = [
  {
    title: "IESA DeepTech Hackathon",
    description: "Top 30 out of 500+ participants in semiconductor die defect detection challenge",
    icon: Trophy,
    highlight: "Top 30/500+",
  },
  {
    title: "Perfect CGPA in Robotics",
    description: "Achieved 10.0/10.0 in Minor Degree in Robotics",
    icon: Medal,
    highlight: "10.0/10.0",
  },
  {
    title: "Academic Excellence",
    description: "Maintaining 9.35 CGPA in Electronics & Communication Engineering",
    icon: Award,
    highlight: "9.35/10.0",
  },
]

const certificates = [
  {
    title: "Machine Learning Specialization",
    issuer: "Coursera - DeepLearning.AI",
    instructor: "Andrew Ng",
  },
  {
    title: "Introduction to LLMs",
    issuer: "NPTEL",
    score: "79%",
  },
]

export function AchievementsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const containerRef = useRef(null)
  const { scrollXProgress } = useScroll({
    container: containerRef,
  })

  return (
    <section className="py-32 px-6 bg-[#1F1F1F]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-[#E63946] font-heading text-xl tracking-widest">05 / ACHIEVEMENTS</span>
          <h2 className="font-heading text-5xl md:text-7xl mt-4 text-[#F5F5F5]">
            MILESTONES
          </h2>
        </motion.div>

        {/* Hackathons & Wins */}
        <div className="mb-20">
          <h3 className="font-heading text-2xl text-[#888888] mb-8">HACKATHONS & WINS</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-[#0A0A0A] p-8 border border-[#2A2A2A] hover:border-[#E63946] transition-colors"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#E63946]/10 flex items-center justify-center">
                  <achievement.icon className="w-8 h-8 text-[#E63946]" />
                </div>
                <span className="font-heading text-4xl text-[#E63946]">{achievement.highlight}</span>
                <h4 className="font-heading text-xl text-[#F5F5F5] mt-4">{achievement.title}</h4>
                <p className="text-[#888888] font-body mt-2 text-sm leading-relaxed">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certificates - Horizontal scroll */}
        <div>
          <h3 className="font-heading text-2xl text-[#888888] mb-8">CERTIFICATES</h3>
          <div 
            ref={containerRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="min-w-[300px] md:min-w-[400px] bg-[#0A0A0A] p-8 border-l-4 border-[#E63946]"
                style={{ scrollSnapAlign: "start" }}
              >
                <h4 className="font-heading text-xl text-[#F5F5F5]">{cert.title}</h4>
                <p className="text-[#888888] font-body mt-2">{cert.issuer}</p>
                {cert.instructor && (
                  <p className="text-[#E63946] font-body text-sm mt-1">Instructor: {cert.instructor}</p>
                )}
                {cert.score && (
                  <p className="text-[#E63946] font-body text-sm mt-1">Score: {cert.score}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
