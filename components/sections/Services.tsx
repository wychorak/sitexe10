"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  Globe, Smartphone, CreditCard, Database, Server, Palette,
  ArrowUpRight, ChevronDown, CheckCircle2, Zap, ShieldCheck, Clock, type LucideIcon
} from "lucide-react"
import { SERVICES } from "@/lib/constants"
import { fadeInUp, staggerContainer } from "@/lib/animations"

// Apple App Store SVG icon
const AppleIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-label="App Store">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
)

const GooglePlayIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-label="Google Play">
    <path d="M3.18 23.76c.3.17.64.22.99.14l13.5-7.79-2.79-2.79-11.7 10.44zM.5 1.2C.19 1.54 0 2.06 0 2.73v18.54c0 .67.19 1.19.51 1.53l.08.08 10.39-10.39v-.24L.58 1.12.5 1.2zM21.5 10.27l-2.89-1.67-3.14 3.14 3.14 3.14 2.9-1.68c.83-.48.83-1.26-.01-1.93zM3.18.24L16.68 8l-2.79 2.79L2.19.14C2.54-.04 2.88-.06 3.18.24z" />
  </svg>
)

const icons: Record<string, LucideIcon> = { Globe, Smartphone, CreditCard, Database, Server, Palette }

// ── Infographic data per core service ──────────────────────────────────────
const SERVICE_INFOGRAPHICS: Record<string, {
  stats: { label: string; value: string; bar?: number }[]
  features: string[]
  types: { label: string; icon?: React.ReactNode }[]
}> = {
  "01": {
    stats: [
      { label: "Czas realizacji", value: "< 3 dni", bar: 20 },
      { label: "Optymalizacja SEO", value: "100%", bar: 100 },
      { label: "PageSpeed Score", value: "95+", bar: 95 },
    ],
    features: ["Responsywny design", "CMS / panel edycji", "Integracja płatności", "Formularze kontaktowe", "Animacje i efekty"],
    types: [
      { label: "Wizytówki" },
      { label: "Landing page" },
      { label: "Sklepy online" },
      { label: "Blogi / Portale" },
      { label: "Systemy SaaS" },
      { label: "Rozwiązania AI" },
    ],
  },
  "02": {
    stats: [
      { label: "Platformy", value: "iOS + Android", bar: 100 },
      { label: "Czas realizacji", value: "od 2 tygodni", bar: 25 },
      { label: "Pokrycie testami", value: "80%+", bar: 80 },
    ],
    features: ["Publikacja App Store", "Publikacja Google Play", "Push notifications", "Płatności in-app", "Tryb offline"],
    types: [
      { label: "iOS", icon: <AppleIcon /> },
      { label: "Android", icon: <GooglePlayIcon /> },
      { label: "React Native" },
      { label: "Expo" },
      { label: "Flutter" },
    ],
  },
}

const CORE_GRADIENTS = [
  "from-cyan/20 via-cyan/5 to-transparent",
  "from-magenta/20 via-magenta/5 to-transparent",
]
const CORE_GLOW = ["box-glow-cyan", "box-glow-magenta"]
const CORE_TEXT = ["text-cyan", "text-magenta"]
const CORE_BORDER = ["border-cyan/30", "border-magenta/30"]
const CORE_BAR_BG = ["bg-cyan", "bg-magenta"]

function CoreServiceCard({ service, i }: { service: (typeof SERVICES)[0]["items"][0]; i: number }) {
  const [open, setOpen] = useState(false)
  const Icon = icons[service.icon]
  const accent = CORE_TEXT[i % 2]
  const glow = CORE_GLOW[i % 2]
  const grad = CORE_GRADIENTS[i % 2]
  const border = CORE_BORDER[i % 2]
  const barBg = CORE_BAR_BG[i % 2]
  const info = SERVICE_INFOGRAPHICS[service.id]

  return (
    <motion.div
      variants={fadeInUp}
      className={`group relative overflow-hidden border ${border} bg-[#050505] ${glow} cursor-default`}
    >
      {/* Animated gradient bg */}
      <div className={`absolute inset-0 bg-gradient-to-br ${grad} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

      {/* Animated scan line */}
      <motion.div
        className="absolute left-0 right-0 h-[1px] pointer-events-none"
        style={{ background: i === 0 ? "rgba(0,255,255,0.18)" : "rgba(255,0,255,0.18)" }}
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 p-8 md:p-10">
        {/* Icon with rotating ring */}
        <div className="relative mb-7 inline-block">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className={`absolute -inset-3 border border-dashed ${border} rounded-full opacity-30 group-hover:opacity-70 transition-opacity`}
          />
          <div className={`${accent} group-hover:scale-110 transition-transform duration-500`}>
            <Icon size={48} strokeWidth={1} />
          </div>
        </div>

        <div className="font-mono text-xs text-gray-600 mb-2">ID: {service.id}</div>
        <h3 className={`text-2xl md:text-3xl font-black text-white mb-3 uppercase tracking-tight group-hover:${accent} transition-colors duration-500`}>
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm font-mono leading-relaxed mb-5">{service.description}</p>

        {/* Store badges for mobile */}
        {service.id === "02" && (
          <div className="flex gap-3 mb-5">
            <div className={`flex items-center gap-2 border ${border} px-3 py-1.5 font-mono text-xs ${accent} bg-black/40`}>
              <AppleIcon />
              <span>App Store</span>
            </div>
            <div className={`flex items-center gap-2 border ${border} px-3 py-1.5 font-mono text-xs ${accent} bg-black/40`}>
              <GooglePlayIcon />
              <span>Google Play</span>
            </div>
          </div>
        )}

        {/* ── INFOGRAPHIC TOGGLE ─────────────────────────────────────── */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex items-center gap-2 font-mono text-xs ${accent} border ${border} px-4 py-2 hover:bg-white/5 transition-all duration-300 mb-0`}
        >
          DOWIEDZ SIĘ WIĘCEJ
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <ChevronDown size={12} />
          </motion.span>
        </button>

        {/* ── INFOGRAPHIC PANEL ──────────────────────────────────────── */}
        <AnimatePresence>
          {open && info && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className={`mt-6 pt-6 border-t ${border} grid grid-cols-1 sm:grid-cols-3 gap-6`}>

                {/* Column 1: Stats / bars */}
                <div>
                  <p className={`font-mono text-[10px] tracking-widest ${accent} mb-3 uppercase`}>// Parametry</p>
                  <div className="flex flex-col gap-3">
                    {info.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="flex justify-between font-mono text-[10px] text-gray-400 mb-1">
                          <span>{stat.label}</span>
                          <span className={accent}>{stat.value}</span>
                        </div>
                        {stat.bar !== undefined && (
                          <div className="h-[3px] bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${stat.bar}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className={`h-full ${barBg} rounded-full`}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2: Features checklist */}
                <div>
                  <p className={`font-mono text-[10px] tracking-widest ${accent} mb-3 uppercase`}>// Funkcje</p>
                  <ul className="flex flex-col gap-2">
                    {info.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 font-mono text-xs text-gray-400">
                        <CheckCircle2 size={11} className={`${accent} mt-0.5 shrink-0`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Types / tags */}
                <div>
                  <p className={`font-mono text-[10px] tracking-widest ${accent} mb-3 uppercase`}>// Rodzaje</p>
                  <div className="flex flex-wrap gap-2">
                    {info.types.map((t) => (
                      <span
                        key={t.label}
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] border ${border} px-2 py-1 text-gray-400`}
                      >
                        {t.icon && <span className={accent}>{t.icon}</span>}
                        {t.label}
                      </span>
                    ))}
                  </div>

                  {/* Mini highlight box */}
                  <div className={`mt-4 border ${border} p-3 bg-black/30`}>
                    <div className="flex items-center gap-2 font-mono text-xs text-gray-500 mb-1">
                      <Zap size={10} className={accent} />
                      {service.id === "01" ? "Realizacje od 500 zł" : "Wycena bezpłatna"}
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs text-gray-500 mb-1">
                      <Clock size={10} className={accent} />
                      {service.id === "01" ? "Czas: poniżej 3 dni" : "Czas: od 2 tygodni"}
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs text-gray-500">
                      <ShieldCheck size={10} className={accent} />
                      Gwarancja jakości 100%
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Corner decorations */}
      <div className={`absolute top-0 right-0 w-16 h-16 border-b border-l ${border} opacity-20 group-hover:opacity-60 transition-opacity`} />
      <div className={`absolute bottom-0 left-0 w-16 h-16 border-t border-r ${border} opacity-20 group-hover:opacity-60 transition-opacity`} />
    </motion.div>
  )
}

export default function Services() {
  const coreServices = SERVICES.find((g) => g.group === "CORE_SERVICES")?.items ?? []
  const extendedServices = SERVICES.find((g) => g.group === "EXTENDED_SERVICES")?.items ?? []

  return (
    <section id="services" className="relative w-full py-16 md:py-24 bg-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeInUp}
          className="mb-12"
        >
          <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl text-white font-bold">
            <span className="text-magenta">&gt;</span> ./uruchom_usługi.sh
          </h2>
          <div className="w-24 h-1 bg-magenta mt-4 box-glow-magenta" />
        </motion.div>

        {/* Core services */}
        <motion.div
          variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-5"
        >
          <div className="inline-flex items-center gap-2 hacker-border px-4 py-2">
            <span className="font-mono text-xs text-cyan">GŁÓWNE</span>
            <span className="font-mono text-xs text-gray-500">KLUCZOWE_USŁUGI</span>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {coreServices.map((service, i) => (
            <CoreServiceCard key={service.id} service={service} i={i} />
          ))}
        </motion.div>

        {/* Extended services */}
        <motion.div
          variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-6"
        >
          <div className="inline-flex items-center gap-2 hacker-border px-4 py-2">
            <span className="font-mono text-xs text-magenta">DODATKOWE</span>
            <span className="font-mono text-xs text-gray-500">INFRASTRUKTURA_I_WSPARCIE</span>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          {extendedServices.map((service) => {
            const Icon = icons[service.icon]
            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={{ y: -3 }}
                className="hacker-border p-5 group cursor-default relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="text-cyan mb-4 group-hover:text-matrix transition-colors relative z-10">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <div className="font-mono text-xs text-gray-600 mb-1 relative z-10">ID: {service.id}</div>
                <h3 className="text-sm font-bold text-white mb-2 uppercase relative z-10">{service.title}</h3>
                <p className="text-gray-500 text-xs font-mono leading-relaxed relative z-10">{service.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
