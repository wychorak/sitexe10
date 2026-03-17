"use client"
import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { fadeInUp, staggerContainer } from "@/lib/animations"
import NeonGlitchCTA from "../common/NeonGlitchCTA"
import HeroCanvas from "../three/HeroCanvas"
import { SITE_CONFIG } from "@/lib/constants"

const TARGET = "sitexe"
const GLYPHS = "!@#$%^&*<>?/|\\[]{}~=+;:_-§±©®™×÷¿¡ΩΨΔΛΞΣФЖДξψωφ01"

// ── Hacker Scramble Title — random glyphs resolve into name, loops ──────────
function NeonWaveTitle() {
  const containerRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const spans = containerRef.current?.querySelectorAll<HTMLSpanElement>(".hero-letter")
    if (!spans) return

    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const intervals: ReturnType<typeof setInterval>[] = []

    const rnd = (arr: string) => arr[Math.floor(Math.random() * arr.length)]

    const scrambleLetter = (el: HTMLSpanElement, finalChar: string, duration: number) =>
      new Promise<void>(resolve => {
        const iv = setInterval(() => {
          if (cancelled) { clearInterval(iv); resolve(); return }
          el.textContent = rnd(GLYPHS)
          el.style.color = "#00ff9f"
          el.style.textShadow = "0 0 10px #00ff9f, 0 0 30px #00ff9f88"
          el.style.opacity = "1"
        }, 40)
        intervals.push(iv)
        const t = setTimeout(() => {
          clearInterval(iv)
          if (!cancelled) {
            el.textContent = finalChar
            el.style.color = "#ffffff"
            el.style.textShadow = "0 0 12px #ffffff44"
            el.style.opacity = "1"
          }
          resolve()
        }, duration)
        timers.push(t)
      })

    const runLoop = () => {
      if (cancelled) return

      // Reset all to dim
      spans.forEach(el => {
        el.textContent = rnd(GLYPHS)
        el.style.color = "#0a2a1a"
        el.style.textShadow = "none"
        el.style.opacity = "0"
      })

      // Stagger scramble each letter into its final char
      const STAGGER = 180
      const SCRAMBLE_DUR = 600

      Array.from(spans).forEach((el, i) => {
        const t = setTimeout(() => {
          if (!cancelled) scrambleLetter(el, TARGET[i], SCRAMBLE_DUR)
        }, i * STAGGER)
        timers.push(t)
      })

      // After all resolved, hold then restart
      const totalTime = (spans.length - 1) * STAGGER + SCRAMBLE_DUR + 3000
      const tLoop = setTimeout(() => {
        if (!cancelled) runLoop()
      }, totalTime)
      timers.push(tLoop)
    }

    const tInit = setTimeout(runLoop, 400)
    timers.push(tInit)

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      intervals.forEach(clearInterval)
    }
  }, [])

  return (
    <h1
      ref={containerRef}
      className="font-mono font-black uppercase tracking-wide leading-none select-none cursor-default"
      style={{ fontSize: "clamp(2rem, 8vw, 5.5rem)", letterSpacing: "0.06em" }}
    >
      <span style={{ color: "#00ff9f", textShadow: "0 0 20px #00ff9faa" }}>{"{ "}</span>
      {TARGET.split("").map((char, i) => (
        <span
          key={i}
          className="hero-letter"
          style={{
            display: "inline-block",
            transition: "color 0.15s ease, text-shadow 0.2s ease, opacity 0.2s ease",
            color: "#ffffff",
            opacity: 1,
          }}
        >
          {char}
        </span>
      ))}
      <span style={{ color: "#00ff9f", textShadow: "0 0 20px #00ff9faa" }}>{" }"}</span>
    </h1>
  )
}

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <HeroCanvas />

      {/* stronger dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/55 pointer-events-none z-[1]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center"
      >
        {/* Badge */}
        <motion.div variants={fadeInUp} className="mb-8 inline-block max-w-full px-4">
          <span className="font-mono text-[10px] sm:text-xs text-cyan bg-cyan/10 border border-cyan/30 px-4 py-1.5 uppercase tracking-widest whitespace-nowrap block text-center">
            Uplink established // Connection secure
          </span>
        </motion.div>

        {/* Animated title */}
        <motion.div variants={fadeInUp} className="mb-5">
          <NeonWaveTitle />
        </motion.div>

        {/* Underline accent */}
        <motion.div
          variants={fadeInUp}
          className="w-32 h-[2px] bg-gradient-to-r from-transparent via-matrix to-transparent mb-6"
          style={{ boxShadow: "0 0 16px #00ff9f88" }}
        />

        <motion.p
          variants={fadeInUp}
          className="font-mono text-base sm:text-lg md:text-xl text-white/90 mb-3 tracking-wide"
        >
          <span className="text-matrix font-bold">{"// "}</span>
          stwórz swój pierwszy projekt z nami
        </motion.p>

        <motion.p
          variants={fadeInUp}
          className="font-mono text-gray-500 max-w-2xl text-xs md:text-sm mb-10 leading-relaxed"
        >
          {SITE_CONFIG.tagline} &mdash; Tworzymy strony, aplikacje webowe i mobilne (iOS &amp; Android) – od prostych wizytówek po skalowalne systemy SaaS i rozwiązania AI.
        </motion.p>

        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6">
          <NeonGlitchCTA text="ROZPOCZNIJ_PROJEKT" href="#contact" color="matrix" />
          <NeonGlitchCTA text="ZOBACZ_PORTFOLIO" href="#portfolio" color="cyan" />
        </motion.div>
      </motion.div>

      {/* ambient corner text */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-15 z-[2]">
        <div className="absolute top-1/4 left-1/4 font-mono text-xs text-matrix animate-data-stream">
          &gt; INITIALIZING_NEURAL_NETWORK...
        </div>
        <div className="absolute top-1/3 right-1/4 font-mono text-xs text-cyan animate-data-stream" style={{ animationDelay: "1s" }}>
          &lt; LOADING_CORE_SYSTEMS...
        </div>
        <div className="absolute bottom-1/3 left-1/3 font-mono text-xs text-matrix/50 animate-data-stream" style={{ animationDelay: "2s" }}>
          &gt; SYNC_STATUS: 99.7%
        </div>
        <div className="absolute bottom-1/4 right-1/3 font-mono text-xs text-cyan/50 animate-data-stream" style={{ animationDelay: "1.5s" }}>
          &lt; EXECUTING_PROTOCOLS...
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 font-mono text-xs text-gray-600 animate-bounce z-10">
        PRZEWIŃ_W_DÓŁ [↓]
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-black/20 to-black pointer-events-none z-[3]" />
    </section>
  )
}
