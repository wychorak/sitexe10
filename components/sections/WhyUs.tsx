"use client"
import { motion } from "motion/react"
import { PROCESS_STEPS, PAYMENT_TERMS } from "@/lib/constants"

const STATS = [
  { label: "NISKIE_CENY", value: "od 500 zł", icon: "💰", desc: "Transparentna wycena bez ukrytych kosztów" },
  { label: "SZYBKA_REALIZACJA", value: "< 3 dni", icon: "⚡", desc: "Proste projekty oddajemy w dni, nie miesiące" },
  { label: "KONTAKT_24/7", value: "zawsze online", icon: "📡", desc: "Bezpośredni dostęp do zespołu przez całą dobę" },
  { label: "GWARANCJA_JAKOŚCI", value: "100%", icon: "🔒", desc: "Płacisz resztę dopiero po pełnej akceptacji" },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="w-full py-16 md:py-24 bg-[#050505] relative overflow-hidden border-y border-matrix/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,255,159,0.07),transparent_60%)]" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl text-white font-bold mb-2">
            <span className="text-matrix">&gt;</span> ./przebieg_współpracy.sh
          </h2>
          <div className="w-24 h-1 bg-matrix mt-3 box-glow-cyan" />
        </motion.div>

        {/* Terminal — full width process steps */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-md border border-matrix/40 bg-black overflow-hidden shadow-[0_0_80px_rgba(0,255,159,0.12)] mb-10"
        >
          {/* Terminal Header bar */}
          <div className="bg-gradient-to-r from-gray-900 via-[#0a120a] to-gray-900 border-b border-matrix/30 px-4 py-2.5 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-4 font-mono text-xs text-matrix/70">root@sitexe:~# ./przebieg_wspolpracy.sh</span>
            <span className="ml-auto font-mono text-xs text-gray-600">bash v5.2.15</span>
          </div>

          {/* Terminal body */}
          <div className="relative p-6 md:p-8 font-mono text-sm">
            {/* subtle scan line */}
            <motion.div
              className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-matrix/15 via-matrix/8 to-transparent"
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-matrix mb-6 text-xs"
            >
              [INFO] Ładowanie kroków realizacji projektu...
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
              {PROCESS_STEPS.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.15 }}
                  className="flex gap-4 items-start mb-7 last:mb-0 group"
                >
                  {/* Step number column */}
                  <div className="flex flex-col items-center shrink-0 pt-1">
                    <div className="w-8 h-8 border border-matrix/60 flex items-center justify-center group-hover:border-matrix group-hover:shadow-[0_0_12px_rgba(0,255,159,0.4)] transition-all duration-300">
                      <span className="font-mono text-xs font-black text-matrix">{step.num}</span>
                    </div>
                    {i < PROCESS_STEPS.length - 1 && i % 2 === 0 && (
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: 40 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                        className="w-[1px] bg-matrix/25 mt-1"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-600 text-xs">$</span>
                      <h3 className="font-mono font-bold text-sm text-matrix tracking-wide">{step.title}</h3>
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed pl-3 border-l border-matrix/20 group-hover:border-matrix/50 transition-colors duration-300">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Blinking cursor */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.0 }}
              className="mt-4 text-xs"
            >
              <span className="text-matrix">root@sitexe:~$</span>{" "}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-white"
              >█</motion.span>
            </motion.p>
          </div>
        </motion.div>

        {/* Stats grid — niskie ceny, szybka realizacja, 24/7, jakość */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              whileHover={{ y: -3 }}
              className="border border-matrix/25 bg-black p-4 md:p-5 group hover:border-matrix/60 hover:shadow-[0_0_20px_rgba(0,255,159,0.1)] transition-all duration-300"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="font-mono text-matrix font-black text-base md:text-lg mb-0.5">{stat.value}</div>
              <div className="font-mono text-gray-500 text-[10px] uppercase tracking-widest mb-1">{stat.label}</div>
              <p className="font-mono text-gray-500 text-xs leading-snug group-hover:text-gray-400 transition-colors">{stat.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Payment model bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="border border-matrix/30 bg-matrix/5 p-5 md:p-7 shadow-[0_0_30px_rgba(0,255,159,0.06)]"
        >
          <div className="font-mono text-xs text-matrix mb-2 tracking-widest">[ BEZPIECZNY_MODEL_PŁATNOŚCI ]</div>
          <div className="font-mono text-xl md:text-2xl font-bold text-white">
            {PAYMENT_TERMS.upfront}
            <span className="text-matrix"> / </span>
            {PAYMENT_TERMS.final}
          </div>
          <p className="mt-2 text-xs text-gray-400 font-mono">
            Start projektu po 20% zaliczki — reszta dopiero po Twojej pełnej akceptacji.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
