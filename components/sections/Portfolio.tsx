"use client"
import { motion } from "motion/react"
import { useState, useEffect } from "react"
import { ExternalLink, Smartphone } from "lucide-react"
import { PROJECTS } from "@/lib/constants"
import { fadeInUp, staggerContainer } from "@/lib/animations"

type Project = (typeof PROJECTS)[number]

// Phone mockup showing live iframe on mobile
function PhoneMockup({ src, title }: { src: string; title: string }) {
  return (
    <div className="flex items-center justify-center w-full h-full bg-[#080808] py-4">
      {/* Phone frame */}
      <div
        className="relative shrink-0"
        style={{ width: 130, height: 220 }}
      >
        {/* Outer shell */}
        <div
          className="absolute inset-0 rounded-[22px] border-2 border-cyan/40 bg-[#0a0a0a] shadow-[0_0_24px_rgba(0,240,255,0.18)]"
        />
        {/* Speaker notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-[4px] rounded-full bg-cyan/20 z-10" />
        {/* Screen area */}
        <div
          className="absolute overflow-hidden rounded-[16px]"
          style={{ inset: "14px 5px 10px 5px" }}
        >
          <iframe
            src={src}
            title={title}
            loading="lazy"
            tabIndex={-1}
            className="border-none pointer-events-none"
            style={{
              width: "375px",
              height: "667px",
              transform: "scale(0.316)",
              transformOrigin: "top left",
            }}
          />
          {/* Cyan tint overlay */}
          <div className="absolute inset-0 bg-cyan/5 mix-blend-color pointer-events-none" />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
        </div>
        {/* Home button line */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-full bg-cyan/25 z-10" />
      </div>

      {/* Label */}
      <div className="ml-4 flex flex-col gap-1">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan">
          <Smartphone size={10} />
          MOBILE_PREVIEW
        </div>
        <div className="font-mono text-xs text-gray-500 leading-snug max-w-[100px]">
          Widok mobilny / responsywny
        </div>
      </div>
    </div>
  )
}

function PortfolioCard({ project, index, isMobile }: { project: Project; index: number; isMobile: boolean }) {
  const cleanTitle = project.title.replace("Projekt: ", "")

  return (
    <motion.div
      variants={fadeInUp}
      className={`group relative hacker-border overflow-hidden bg-[#050505] flex flex-col ${index === 2 ? "md:col-span-2" : ""}`}
    >
      {/* Live preview */}
      <div className="relative w-full overflow-hidden" style={{ height: isMobile ? "240px" : "320px" }}>
        {isMobile ? (
          <PhoneMockup src={project.link} title={project.title} />
        ) : (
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
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent z-20 pointer-events-none" />
          </>
        )}
      </div>

      {/* Footer bar */}
      <div className="flex items-center justify-between px-5 py-4 border-t border-matrix/10 bg-[#050505]">
        <div>
          <div className="font-mono text-[10px] text-gray-600 mb-0.5">{project.category}</div>
          <h3 className="font-mono font-bold text-sm sm:text-base text-white group-hover:text-cyan transition-colors">
            {cleanTitle}
          </h3>
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-mono text-xs text-matrix border border-matrix/30 px-3 py-2 hover:bg-matrix hover:text-black transition-all shrink-0"
          aria-label={`Otwórz ${project.title}`}
        >
          <ExternalLink size={11} />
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
