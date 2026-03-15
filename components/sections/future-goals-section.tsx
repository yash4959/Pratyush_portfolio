"use client"

import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"

export function FutureGoalsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section className="py-32 px-6 bg-[#0A0A0A] overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-[#E63946] font-heading text-xl tracking-widest">06 / VISION</span>
          <h2 className="font-heading text-5xl md:text-7xl mt-4 text-[#F5F5F5]">
            FUTURE GOALS
          </h2>
        </motion.div>

        {/* Manifesto style large typography */}
        <div className="relative">
          <motion.div style={{ y }} className="absolute -right-20 top-0 opacity-5">
            <span className="font-heading text-[300px] text-[#F5F5F5] leading-none">
              BUILD
            </span>
          </motion.div>
          
          <div className="relative z-10 space-y-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="font-heading text-4xl md:text-6xl text-[#F5F5F5] leading-tight">
                PIONEERING THE FUTURE OF
                <span className="text-[#E63946]"> ROBOTICS</span> AND
                <span className="text-[#E63946]"> INTELLIGENT AUTOMATION</span>
              </h3>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-6"
              >
                <div className="h-1 w-20 bg-[#E63946]" />
                <p className="text-[#888888] font-body text-lg leading-relaxed">
                  My vision is to contribute to cutting-edge engineering innovation by developing 
                  AI systems that seamlessly integrate with physical hardware. From edge computing 
                  solutions to real-time robotics control, I aim to bridge the gap between 
                  algorithmic intelligence and mechanical precision.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="space-y-6"
              >
                <div className="h-1 w-20 bg-[#F5F5F5]" />
                <p className="text-[#888888] font-body text-lg leading-relaxed">
                  Building impactful systems that solve real-world problems - from industrial 
                  automation to assistive robotics. I believe in the power of combining technical 
                  excellence with creative problem-solving to engineer solutions that matter.
                </p>
              </motion.div>
            </div>

            {/* Goal cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              {[
                { number: "01", title: "ROBOTICS INNOVATION", desc: "Push boundaries in robotic control systems and digital twin technology" },
                { number: "02", title: "AI INTEGRATION", desc: "Develop intelligent systems that learn and adapt in real-time" },
                { number: "03", title: "INDUSTRY IMPACT", desc: "Create solutions that transform industrial automation" },
              ].map((goal, index) => (
                <motion.div
                  key={goal.number}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="bg-[#1F1F1F] p-8 border-t-2 border-solid border-[#E63946] group hover:bg-[#2A2A2A] transition-colors"
                >
                  <span className="font-heading text-3xl text-[#2A2A2A] group-hover:text-[#E63946] transition-colors">{goal.number}</span>
                  <h4 className="font-heading text-xl text-[#F5F5F5] mt-4">{goal.title}</h4>
                  <p className="text-[#888888] font-body mt-2 text-sm">{goal.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
