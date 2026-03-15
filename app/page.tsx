"use client"

import { CustomCursor } from "@/components/custom-cursor"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { ResumeSection } from "@/components/sections/resume-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { GallerySection } from "@/components/sections/gallery-section"
import { AchievementsSection } from "@/components/sections/achievements-section"
import { FutureGoalsSection } from "@/components/sections/future-goals-section"
import { SwotSection } from "@/components/sections/swot-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { ConnectSection } from "@/components/sections/connect-section"

export default function Portfolio() {
  return (
    <main className="bg-[#0A0A0A] text-[#F5F5F5] min-h-screen overflow-x-hidden">
      {/* Custom cursor - hidden on touch devices */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>
      
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center mix-blend-difference">
        <a href="#" className="font-heading text-2xl text-[#F5F5F5]">PM</a>
        <div className="hidden md:flex gap-8">
          {["ABOUT", "PROJECTS", "DESIGN", "CONNECT"].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-heading text-sm tracking-wider text-[#F5F5F5] hover:text-[#E63946] transition-colors"
              data-cursor-text="GO"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Sections */}
      <HeroSection />
      <AboutSection />
      <ResumeSection />
      <ProjectsSection />
      <GallerySection />
      <AchievementsSection />
      <FutureGoalsSection />
      <SwotSection />
      <TestimonialsSection />
      <ConnectSection />
    </main>
  )
}
