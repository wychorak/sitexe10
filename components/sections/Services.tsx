"use client"
import { motion } from "motion/react"
import { Globe, Smartphone, CreditCard, Database, Server, Palette, ArrowUpRight, type LucideIcon } from "lucide-react"
import { SERVICES } from "@/lib/constants"
import { fadeInUp, staggerContainer } from "@/lib/animations"

const icons: Record<string, LucideIcon> = { Globe, Smartphone, CreditCard, Database, Server, Palette }

const CORE_GRADIENTS = [
  "from-cyan/20 via-cyan/5 to-transparent",
  "from-magenta/20 via-magenta/5 to-transparent",
]
const CORE_ACCENTS = ["cyan", "magenta"]
const CORE_GLOW = ["box-glow-cyan", "box-glow-magenta"]
const CORE_TEXT = ["text-cyan", "text-magenta"]
const CORE_BORDER = ["border-cyan/30", "border-magenta/30"]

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

        {/* Core services — spectacular cards */}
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
          {coreServices.map((service, i) => {
            const Icon = icons[service.icon]
            const accent = CORE_TEXT[i % 2]
            const glow = CORE_GLOW[i % 2]
            const grad = CORE_GRADIENTS[i % 2]
            const border = CORE_BORDER[i % 2]
            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group relative overflow-hidden border ${border} bg-[#050505] ${glow} cursor-default`}
              >
                {/* Animated gradient bg */}
                <div className={`absolute inset-0 bg-gradient-to-br ${grad} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                {/* Animated scan line on hover */}
                <motion.div
                  initial={false}
                  className="absolute left-0 right-0 h-[1px] pointer-events-none"
                  style={{ background: i === 0 ? "rgba(0,255,255,0.2)" : "rgba(255,0,255,0.2)" }}
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative z-10 p-8 md:p-10">
                  {/* Icon with animated ring */}
                  <div className="relative mb-8 inline-block">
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
                  <h3 className={`text-2xl md:text-3xl font-black text-white mb-4 uppercase tracking-tight group-hover:${accent} transition-colors duration-500`}>
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-mono leading-relaxed mb-6">{service.description}</p>

                  {/* CTA button */}
                  <div className={`inline-flex items-center gap-2 font-mono text-xs ${accent} border ${border} px-4 py-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500`}>
                    DOWIEDZ SIĘ WIĘCEJ
                    <ArrowUpRight size={12} />
                  </div>
                </div>

                {/* Corner decoration */}
                <div className={`absolute top-0 right-0 w-16 h-16 border-b border-l ${border} opacity-20 group-hover:opacity-60 transition-opacity`} />
                <div className={`absolute bottom-0 left-0 w-16 h-16 border-t border-r ${border} opacity-20 group-hover:opacity-60 transition-opacity`} />
              </motion.div>
            )
          })}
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
