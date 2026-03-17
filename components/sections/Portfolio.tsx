"use client"
import { motion } from "motion/react"
import { useState, useEffect } from "react"
import { ExternalLink } from "lucide-react"
import { PROJECTS } from "@/lib/constants"
import { fadeInUp, staggerContainer } from "@/lib/animations"

type Project = (typeof PROJECTS)[number]

function PortfolioCard({ project, index, isMobile }: { project: Project; index: number; isMobile: boolean }) {
  const cleanTitle = project.title.replace("Projekt: ", "")

  return (
    <motion.div
      variants={fadeInUp}
      className={`group relative hacker-border overflow-hidden bg-[#050505] flex flex-col ${index === 2 ? "md:col-span-2" : ""}`}
    >
      {/* Live preview — always visible */}
      <div className="relative w-full overflow-hidden" style={{ height: isMobile ? "220px" : "320px" }}>
        {!isMobile ? (
          <>
            <div className="absolute inset-0 bg-cyan/5 mix-blend-color z-10 pointer-events-none" />
            <iframe
              src={project.link}
              loading="lazy"
              tabIndex={-1}
              title={project.title}
              className="absolute top-0 left-0 w-[300%] h-[300%] origin-top-left border-none pointer-events-none transition-transform duration-700 group-hover:scale-[1.04]"
              style={{ transform: "scale(0.3333)", transformOrigin: "top left" }}
            />
            {/* Gradient fade bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent z-20 pointer-events-none" />
          </>
        ) : (
          <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
            <span className="font-mono text-4xl font-black text-white/10 tracking-tighter uppercase">{cleanTitle}</span>
          </div>
        )}
      </div>

      {/* Footer bar */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-matrix/10 bg-[#050505]">
        <div>
          <div className="font-mono text-[10px] text-gray-600 mb-0.5">{project.category}</div>
          <h3 className="font-mono font-bold text-base text-white group-hover:text-glow-cyan transition-all">
            {project.title}
          </h3>
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-mono text-xs text-matrix border border-matrix/30 px-3 py-2 hover:bg-matrix hover:text-black transition-all"
          aria-label={`Otwórz ${project.title}`}
        >
          <ExternalLink size={12} />
          OTWÓRZ
        </a>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  return (
    <section id="portfolio" className="relative w-full py-16 md:py-24 bg-black">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-10 flex flex-col md:flex-row justify-between items-end gap-4"
        >
          <div>
            <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl text-white font-bold">
              <span className="text-cyan">SYS.</span>ZOBACZ_REALIZACJE()
            </h2>
            <div className="w-24 h-1 bg-cyan mt-4 box-glow-cyan" />
          </div>
          <div className="font-mono text-xs text-gray-500 max-w-sm">
            {"// Baza danych projektów sklasyfikowanych. Wymagany poziom dostępu: publiczny."}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {PROJECTS.map((project, index) => (
            <PortfolioCard key={project.id} project={project} index={index} isMobile={isMobile} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
