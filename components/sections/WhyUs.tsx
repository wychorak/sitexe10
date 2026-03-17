"use client"
import { motion } from "motion/react"
import { PROCESS_STEPS, PAYMENT_TERMS } from "@/lib/constants"

const WHY_US_POINTS = [
  { title: "1. ZERO_SCHEMATÓW", description: "Dostarczamy czysty i zoptymalizowany kod. Bez gotowych szablonów, tylko wydajne rozwiązania tworzone pod klienta." },
  { title: "2. SPRAWNA_REALIZACJA", description: "Pracujemy szybko i metodycznie, dlatego dostarczamy projekty w krótkim czasie bez kompromisów dla jakości." },
  { title: "3. STABILNOŚĆ_I_BEZPIECZEŃSTWO", description: "Nasze strony i aplikacje wdrażamy zgodnie z aktualnymi standardami bezpieczeństwa i praktykami produkcyjnymi." },
  { title: "4. PEŁNA_KOMUNIKACJA", description: "Jesteś na bieżąco z każdym krokiem realizacji. Otwarty kanał kontaktu, regularne aktualizacje i bezpośredni dostęp do zespołu." },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="w-full py-16 md:py-24 bg-[#050505] relative overflow-hidden border-y border-matrix/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,255,159,0.06),transparent_55%)]" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* ── TERMINAL: Dlaczego my ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl text-white font-bold mb-2">
            [ DLACZEGO_MY + PRZEBIEG_WSPÓŁPRACY ]
          </h2>
          <div className="w-24 h-1 bg-matrix mt-3 box-glow-cyan" />
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-10">
          {/* Terminal block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-md border border-matrix/35 bg-black overflow-hidden shadow-[0_0_60px_rgba(0,255,159,0.1)]"
          >
            {/* Terminal Header */}
            <div className="bg-gradient-to-r from-gray-900 via-[#0c1320] to-gray-900 border-b border-matrix/30 px-4 py-2 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-4 font-mono text-xs text-matrix/70">root@sitexe:~# cat dlaczego_my.txt</span>
            </div>
            <div className="relative p-5 md:p-6 font-mono text-sm leading-relaxed text-gray-200">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,255,159,0.03),transparent_35%)]" />
              <motion.div
                initial={{ top: "0%", opacity: 0 }}
                whileInView={{ top: "100%", opacity: [0, 0.35, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-matrix/25 via-matrix/12 to-transparent"
              />
              {WHY_US_POINTS.map((point, i) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
                >
                  <p className="mb-1 text-cyan font-bold tracking-wide">{point.title}</p>
                  <p className="mb-4 pl-3 text-gray-300 text-xs md:text-sm">{point.description}</p>
                </motion.div>
              ))}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
                className="mt-2"
              >
                <span className="text-matrix">user:~$</span>{" "}
                <motion.span
                  animate={{ opacity: [1, 0.15, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="text-white"
                >_</motion.span>
              </motion.p>
            </div>
          </motion.div>

          {/* Process steps block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 + i * 0.1 }}
                className="relative flex gap-4 items-start"
              >
                {/* Number + line */}
                <div className="flex flex-col items-center shrink-0 pt-1">
                  <div className="font-mono text-xl font-black text-white/25 w-8 text-center leading-none">{step.num}</div>
                  {i < PROCESS_STEPS.length - 1 && (
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
                      className="w-[1px] bg-matrix/30 mt-2 min-h-[28px]"
                    />
                  )}
                </div>
                <div className="pb-2">
                  <h3 className="font-mono font-bold text-sm text-matrix mb-1">{step.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Payment model bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hacker-border box-glow-cyan bg-cyan/5 p-5 md:p-7"
        >
          <div className="font-mono text-xs text-cyan mb-2">[ BEZPIECZNY_MODEL_PŁATNOŚCI ]</div>
          <div className="font-mono text-xl md:text-2xl font-bold text-white">
            {PAYMENT_TERMS.upfront}
            <span className="text-cyan"> / </span>
            {PAYMENT_TERMS.final}
          </div>
          <p className="mt-3 text-xs text-gray-300 font-mono">
            Transparentny model rozliczenia: start projektu aktywowany po 20%, finalna płatność dopiero po pełnej akceptacji.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
