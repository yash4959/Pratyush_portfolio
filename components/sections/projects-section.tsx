"use client"

import React from "react"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import { MagneticButton } from "@/components/magnetic-button"

const projects = [
  {
    id: 1,
    title: "SEMICONDUCTOR DIE DEFECT DETECTION",
    subtitle: "Top 30/500+ | IESA DeepTech Hackathon",
    description: "Architected an edge vision pipeline using MobileNetV2 on a 23k image dataset. Implementing INT8 Quantization for deployment on NXP i.MX RT for real-time industrial wafer inspection.",
    tech: ["NXP i.MX RT", "MobileNetV2", "Edge AI", "Python"],
    date: "Jan 2026 - Feb 2026",
    color: "#E63946",
    github: "https://github.com/yash4959/Die-Trying",
    image: "/1.jpg",
  },
  {
    id: 2,
    title: "ROBOTIC ARM WITH DIGITAL TWIN",
    subtitle: "Real-time Hardware-Simulation Sync",
    description: "Developing a Digital Twin in MuJoCo for real-time synchronization between physical hardware and simulation. Integrated PEM driver and current sensors for bidirectional control and haptic collision detection.",
    tech: ["Python", "MuJoCo", "PWM Driver", "Sensors", "Servos"],
    date: "Jan 2026 - Present",
    color: "#F5F5F5",
    github: "https://github.com/Pratyushm982",
    image: "/2.jpg",
  },
  {
    id: 3,
    title: "CELL SEGMENTATION",
    subtitle: "Biological Image Processing",
    description: "Developed a biological image segmentation model using Morphological Preprocessing and Watershed algorithms. Achieved avg 90+ IoU and Dice accuracy for identifying overlapping cell structures in microscopy datasets.",
    tech: ["Python", "OpenCV", "Morphology", "Watershed"],
    date: "Oct 2025 - Nov 2025",
    color: "#E63946",
    github: "https://github.com/Pratyushm982",
    image: "/3.jpg",
  },
  {
    id: 4,
    title: "LAYERED IMAGE EFFECTS APPLICATION",
    subtitle: "Non-destructive Image Manipulation",
    description: "Developing a desktop application featuring a stackable engine for non-destructive image manipulation. Engineered custom high-performance algorithms for 20+ Dither styles, glow, and noise effects.",
    tech: ["Python", "NumPy", "OpenCV"],
    date: "Dec 2025 - Present",
    color: "#F5F5F5",
    github: "https://github.com/Pratyushm982",
    image: "/4.jpg",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const isReversed = index % 2 === 1
  // Projects 1 & 3 (index 0 & 2) slide from left: x: -100
  // Projects 2 & 4 (index 1 & 3) slide from right: x: 100
  const initialX = index % 2 === 0 ? -100 : 100

  return (
    <motion.div 
      className="w-full max-w-6xl mx-auto py-16 md:py-24"
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${isReversed ? 'lg:grid-flow-dense' : ''}`}>
        {/* Project visual */}
        <div className={`relative aspect-video lg:aspect-square max-h-[400px] w-full group overflow-hidden ${isReversed ? 'lg:col-start-2' : ''}`}>
          <div 
            className="absolute inset-0 bg-[#0A0A0A] border-2 border-solid"
            style={{ borderColor: project.color }}
          >
            {/* Background number matches project id */}
            <span className="absolute inset-0 flex items-center justify-center font-heading text-[120px] md:text-[180px] text-[#2A2A2A] select-none opacity-20 transition-opacity duration-500 group-hover:opacity-0">
              0{project.id}
            </span>
            
            {/* Project Image */}
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-all duration-500 saturate-[0.2] group-hover:saturate-100 opacity-60 group-hover:opacity-100"
              />
              <div 
                className="absolute inset-0 opacity-40 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${project.color} 0%, transparent 70%)` }}
              />
              {/* Subtle glass overlay */}
              <div className="absolute inset-0 bg-[#0A0A0A]/20 backdrop-blur-[2px] group-hover:backdrop-blur-0 transition-all duration-500" />
            </div>
          </div>
          
          {/* Corner accents - stay on top */}
          <div className="absolute top-0 left-0 w-6 h-6 md:w-10 md:h-10 border-t-2 border-l-2 border-solid z-10" style={{ borderColor: project.color }} />
          <div className="absolute top-0 right-0 w-6 h-6 md:w-10 md:h-10 border-t-2 border-r-2 border-solid z-10" style={{ borderColor: project.color }} />
          <div className="absolute bottom-0 left-0 w-6 h-6 md:w-10 md:h-10 border-b-2 border-l-2 border-solid z-10" style={{ borderColor: project.color }} />
          <div className="absolute bottom-0 right-0 w-6 h-6 md:w-10 md:h-10 border-b-2 border-r-2 border-solid z-10" style={{ borderColor: project.color }} />
        </div>
        
        {/* Project info */}
        <div className={`space-y-4 lg:space-y-5 ${isReversed ? 'lg:col-start-1 lg:text-right' : ''}`}>
          <div className={`flex items-center gap-4 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
            <span 
              className="font-heading text-5xl md:text-6xl"
              style={{ color: project.color }}
            >
              0{project.id}
            </span>
            <div className="h-px flex-1 bg-[#2A2A2A]" />
          </div>
          
          <div>
            <span className="text-[#888888] font-body text-sm tracking-wider">{project.date}</span>
            <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl text-[#F5F5F5] mt-2 leading-tight">
              {project.title}
            </h3>
            <p className="font-heading text-base md:text-lg mt-2" style={{ color: project.color }}>
              {project.subtitle}
            </p>
          </div>
          
          <p className="text-[#888888] font-body leading-relaxed text-sm md:text-base">
            {project.description}
          </p>
          
          <div className={`flex flex-wrap gap-2 ${isReversed ? 'lg:justify-end' : ''}`}>
            {project.tech.map((tech) => (
              <span 
                key={tech} 
                className="px-3 py-1 bg-[#1F1F1F] text-[#F5F5F5] font-body text-xs md:text-sm border border-[#2A2A2A]"
              >
                {tech}
              </span>
            ))}
          </div>
          
          <div className={`flex gap-4 pt-4 ${isReversed ? 'lg:justify-end' : ''}`}>
            <MagneticButton cursorText="VIEW">
              <a 
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent border border-solid border-[#F5F5F5] text-[#F5F5F5] font-heading text-sm tracking-wider hover:bg-[#F5F5F5] hover:text-[#0A0A0A] transition-colors"
              >
                <Github className="w-4 h-4" />
                CODE
              </a>
            </MagneticButton>
            <MagneticButton cursorText="OPEN">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 text-[#F5F5F5] font-heading text-sm tracking-wider hover:text-[#E63946] transition-colors">
                <ExternalLink className="w-4 h-4" />
                DETAILS
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#0A0A0A] py-24 px-6 md:px-12 overflow-hidden">
      {/* Section header */}
      <div className="max-w-6xl mx-auto mb-16">
        <span className="text-[#E63946] font-heading text-lg md:text-xl tracking-widest">03 / PROJECTS</span>
        <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl mt-2 text-[#F5F5F5]">FEATURED WORK</h2>
      </div>
      
      {/* Project list - Simple vertical flow with slide-in animations */}
      <div className="flex flex-col">
        {projects.map((project, index) => (
          <ProjectCard 
            key={project.id} 
            project={project} 
            index={index}
          />
        ))}
      </div>
    </section>
  )
}
