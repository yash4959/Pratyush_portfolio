"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Linkedin, Github, Mail, ArrowUpRight } from "lucide-react"
import { MagneticButton } from "@/components/magnetic-button"

const links = [
  {
    name: "LINKEDIN",
    url: "https://linkedin.com/in/pratyushm289",
    icon: Linkedin,
    username: "/pratyushm289",
  },
  {
    name: "GITHUB",
    url: "https://github.com/Pratyushm982",
    icon: Github,
    username: "/Pratyushm982",
  },
  {
    name: "EMAIL",
    url: "mailto:pratyushm982@gmail.com",
    icon: Mail,
    username: "pratyushm982@gmail.com",
  },
]

export function ConnectSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="connect" className="py-32 px-6 bg-[#0A0A0A] relative overflow-hidden" ref={ref}>
      {/* Background text */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <span className="font-heading text-[20vw] text-[#1F1F1F] leading-none whitespace-nowrap">
          CONNECT
        </span>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#E63946] font-heading text-xl tracking-widest">09 / CONTACT</span>
          <h2 className="font-heading text-6xl md:text-8xl lg:text-9xl mt-4 text-[#F5F5F5]">
            {"LET'S"}
            <br />
            <span className="text-[#E63946]">CONNECT</span>
          </h2>
        </motion.div>

        {/* Links */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {links.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <MagneticButton cursorText="OPEN">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-6 bg-[#1F1F1F] hover:bg-[#2A2A2A] transition-colors border border-solid border-transparent hover:border-[#E63946]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#E63946] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <link.icon className="w-6 h-6 text-[#F5F5F5]" />
                    </div>
                    <div>
                      <p className="font-heading text-xl text-[#F5F5F5]">{link.name}</p>
                      <p className="text-[#888888] font-body text-sm">{link.username}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-[#888888] group-hover:text-[#E63946] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </a>
              </MagneticButton>
            </motion.div>
          ))}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <p className="font-heading text-3xl md:text-5xl text-[#F5F5F5]">
            {"\"LET'S BUILD SOMETHING"}
            <br />
            <span className="text-[#E63946]">MEANINGFUL.{"\""}</span>
          </p>
          
          <div className="mt-12 flex justify-center gap-2">
            <div className="w-2 h-2 bg-[#E63946]" />
            <div className="w-2 h-2 bg-[#F5F5F5]" />
            <div className="w-2 h-2 bg-[#888888]" />
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-32 pt-8 border-t border-[#2A2A2A] flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-[#888888] font-body text-sm">
            Designed & Built by Pratyush Maheshwari
          </p>
          <p className="text-[#888888] font-body text-sm">
            Sughad, Gandhinagar
          </p>
        </motion.footer>
      </div>
    </section>
  )
}
