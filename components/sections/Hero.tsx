"use client"
import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { fadeInUp, staggerContainer } from "@/lib/animations"
import NeonGlitchCTA from "../common/NeonGlitchCTA"
import HeroCanvas from "../three/HeroCanvas"
import { SITE_CONFIG } from "@/lib/constants"

const TARGET = "sitexe"

// ── Neon Wave Title — letters ignite one by one, then reset and repeat ──────
function NeonWaveTitle() {
  const containerRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const letters = containerRef.current?.querySelectorAll<HTMLSpanElement>(".hero-letter")
    if (!letters) return

    let animId: ReturnType<typeof setTimeout>
    let cancelFlag = false

    const DIM   = { color: "#0a2a1a", textShadow: "none", opacity: 0.25 }
    const PEAK  = {
      color: "#ffffff",
      textShadow: [
        "0 0 8px #00ff9f",
        "0 0 20px #00ff9f",
        "0 0 55px #00ff9fcc",
        "0 0 100px #00ff9f66",
        "0 0 160px #00ff9f33",
      ].join(", "),
      opacity: 1,
    }
    const LIT   = {
      color: "#00ff9f",
      textShadow: "0 0 30px #00ff9faa, 0 0 60px #00ff9f44",
      opacity: 1,
    }

    const applyStyle = (el: HTMLSpanElement, s: typeof DIM) => {
      el.style.color      = s.color
      el.style.textShadow = s.textShadow
      el.style.opacity    = String(s.opacity)
    }

    // Start all dim
    letters.forEach(el => applyStyle(el, DIM))

    const runWave = () => {
      if (cancelFlag) return

      // Phase 1: ignite wave left→right
      const STAGGER = 130   // ms between each letter peak
      const HOLD    = 160   // ms letter stays at PEAK before settling to LIT
      const PAUSE   = 2800  // ms to hold LIT before resetting

      letters.forEach((el, i) => {
        const t1 = setTimeout(() => {
          if (cancelFlag) return
          applyStyle(el, PEAK)
        }, i * STAGGER)

        const t2 = setTimeout(() => {
          if (cancelFlag) return
          applyStyle(el, LIT)
        }, i * STAGGER + HOLD)

        animId = t2 // just keep last one (cleanup via cancelFlag)
        void t1
      })

      const totalWave = (letters.length - 1) * STAGGER + HOLD
      // Phase 2: hold, then dim all & loop
      const tLoop = setTimeout(() => {
        if (cancelFlag) return
        // Fade-out wave right→left
        letters.forEach((el, i) => {
          const t = setTimeout(() => {
            if (cancelFlag) return
            applyStyle(el, DIM)
          }, i * 60)
          void t
        })
        const tRepeat = setTimeout(() => {
          if (!cancelFlag) runWave()
        }, letters.length * 60 + 400)
        void tRepeat
      }, totalWave + PAUSE)
      void tLoop
    }

    const initTimer = setTimeout(runWave, 300)
    return () => {
      cancelFlag = true
      clearTimeout(initTimer)
      clearTimeout(animId)
    }
  }, [])

  return (
    <h1
      ref={containerRef}
      className="font-orbitron font-black uppercase tracking-widest leading-none select-none cursor-default"
      style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)", letterSpacing: "0.18em" }}
    >
      {TARGET.split("").map((char, i) => (
        <span
          key={i}
          className="hero-letter"
          style={{
            display: "inline-block",
            transition: "color 0.18s ease, text-shadow 0.22s ease, opacity 0.22s ease",
            color: "#0a2a1a",
            opacity: 0.25,
          }}
        >
          {char}
        </span>
      ))}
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
