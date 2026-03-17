"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants"

const GLYPHS = "!@#$%^&*<>?/|\\[]{}~=+;:_-§±©®™×÷ΩΨΔΛΞΣξψωφ01"

function ScrambleLogo() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const intervals: ReturnType<typeof setInterval>[] = []
    const rnd = (s: string) => s[Math.floor(Math.random() * s.length)]

    const runLoop = () => {
      if (cancelled) return
      // scramble
      const iv = setInterval(() => {
        if (cancelled) { clearInterval(iv); return }
        el.textContent = rnd(GLYPHS)
        el.style.color = "#00ff9f"
        el.style.textShadow = "0 0 8px #00ff9f, 0 0 20px #00ff9f88"
      }, 40)
      intervals.push(iv)
      // resolve to "s"
      const t1 = setTimeout(() => {
        clearInterval(iv)
        if (!cancelled) {
          el.textContent = "s"
          el.style.color = "#ffffff"
          el.style.textShadow = "0 0 12px #00ff9faa"
        }
        // hold then loop
        const t2 = setTimeout(() => { if (!cancelled) runLoop() }, 2500)
        timers.push(t2)
      }, 500)
      timers.push(t1)
    }

    const tInit = setTimeout(runLoop, 600)
    timers.push(tInit)
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      intervals.forEach(clearInterval)
    }
  }, [])

  return <span ref={ref} style={{ color: "#ffffff" }}>s</span>
}

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false)
    if (pathname === "/") {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled || isOpen ? "bg-black/90 backdrop-blur-md border-matrix/20 py-4" : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center relative z-50">
        <Link
          href="/"
          onClick={handleLogoClick}
          className="font-mono text-xl font-bold text-white tracking-tighter"
          aria-label="Przejdz do strony glownej"
        >
          <span className="text-matrix">{"{"}</span><ScrambleLogo /><span className="text-matrix">{"}"}</span>
          <span className="animate-pulse text-matrix">_</span>
        </Link>

        <nav className="hidden md:flex gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={`${link.name}-${link.href}`}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-mono text-sm text-gray-400 hover:text-cyan transition-colors hover:text-glow-cyan"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden font-mono text-matrix border border-matrix px-3 py-1 text-sm hover:bg-matrix hover:text-black transition-colors"
          aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
        >
          {isOpen ? "[ ZAMKNIJ ]" : "[ MENU ]"}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full h-screen bg-black/95 backdrop-blur-xl border-t border-matrix/20 md:hidden flex flex-col pt-10 px-6 z-40"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={`${link.name}-${link.href}`}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-mono text-xl font-bold text-gray-400 hover:text-cyan py-6 border-b border-gray-900 transition-colors"
              >
                <span className="text-matrix mr-4 text-xs opacity-50">{`0${i + 1}`}</span>
                {link.name}
              </motion.a>
            ))}

            <div className="mt-10 font-mono text-xs text-matrix opacity-50 animate-pulse">
              {"// SYSTEM.OCZEKUJE_NA_DANE_"}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
