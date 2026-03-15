"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Download, Cpu, Palette, Code, Brain, Cog, Terminal } from "lucide-react"
import { MagneticButton } from "@/components/magnetic-button"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const engineeringSkills = [
  { name: "Robotics", icon: Cog },
  { name: "Artificial Intelligence", icon: Brain },
  { name: "Machine Learning", icon: Cpu },
  { name: "Embedded Systems", icon: Terminal },
  { name: "Python", icon: Code },
  { name: "OpenCV", icon: Code },
  { name: "TensorFlow", icon: Brain },
  { name: "8086 Assembly", icon: Terminal },
]

const designSkills = [
  { name: "Adobe Photoshop", icon: Palette },
  { name: "Adobe Illustrator", icon: Palette },
  { name: "Figma", icon: Palette },
  { name: "Poster Design", icon: Palette },
  { name: "Typography", icon: Palette },
  { name: "Visual Composition", icon: Palette },
]

export function ResumeSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="resume" className="py-32 px-6 bg-[#0A0A0A]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="text-[#E63946] font-heading text-xl tracking-widest">02 / RESUME</span>
              <h2 className="font-heading text-5xl md:text-7xl mt-4 text-[#F5F5F5]">
                SKILLS & EXPERTISE
              </h2>
            </div>
            <MagneticButton cursorText="DOWNLOAD">
              <a 
                href="/resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 bg-[#E63946] text-[#F5F5F5] font-heading text-lg tracking-wider hover:bg-[#c72836] transition-colors"
              >
                <Download className="w-5 h-5" />
                DOWNLOAD CV
              </a>
            </MagneticButton>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Engineering Skills */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-[#E63946] flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-[#F5F5F5]" />
                </div>
                <h3 className="font-heading text-3xl text-[#F5F5F5]">ENGINEERING</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {engineeringSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="group flex items-center gap-3 p-4 bg-[#1F1F1F] hover:bg-[#2A2A2A] transition-colors border-l-2 border-solid border-transparent hover:border-[#E63946]"
                  >
                    <skill.icon className="w-5 h-5 text-[#E63946]" />
                    <span className="font-body text-[#F5F5F5] group-hover:text-[#E63946] transition-colors">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Design Skills */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-[#F5F5F5] flex items-center justify-center">
                  <Palette className="w-6 h-6 text-[#0A0A0A]" />
                </div>
                <h3 className="font-heading text-3xl text-[#F5F5F5]">DESIGN</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {designSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="group flex items-center gap-3 p-4 bg-[#1F1F1F] hover:bg-[#2A2A2A] transition-colors border-l-2 border-solid border-transparent hover:border-[#F5F5F5]"
                  >
                    <skill.icon className="w-5 h-5 text-[#F5F5F5]" />
                    <span className="font-body text-[#F5F5F5] group-hover:text-[#888888] transition-colors">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Certifications */}
          <motion.div variants={itemVariants} className="mt-20">
            <h3 className="font-heading text-3xl text-[#F5F5F5] mb-8">CERTIFICATIONS</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#1F1F1F] p-6 border-t-2 border-solid border-[#E63946]">
                <h4 className="font-heading text-xl text-[#F5F5F5]">Machine Learning Specialization</h4>
                <p className="text-[#888888] font-body mt-2">Coursera (DeepLearning.AI) - Andrew Ng</p>
                <p className="text-[#888888] font-body text-sm mt-2">Supervised & unsupervised learning, neural network architectures</p>
              </div>
              <div className="bg-[#1F1F1F] p-6 border-t-2 border-solid border-[#F5F5F5]">
                <h4 className="font-heading text-xl text-[#F5F5F5]">Introduction to Large Language Models</h4>
                <p className="text-[#888888] font-body mt-2">NPTEL - Score: 79%</p>
                <p className="text-[#888888] font-body text-sm mt-2">LLM architectures, prompt engineering, transformer models</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
