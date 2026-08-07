"use client"
import { motion } from "motion/react"
import { useForm as useHookForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { SITE_CONFIG } from "@/lib/constants"
import { Mail, Clock, Send } from "lucide-react"

const DEADLINE_OPTIONS = ["< 3 dni", "do 2 tygodni", "do 1 miesiąca", "1–3 miesiące", "elastycznie"]
const BUDGET_OPTIONS = ["do 500 zł", "500 – 2 000 zł", "2 000 – 5 000 zł", "5 000 – 15 000 zł", "> 15 000 zł"]

const contactSchema = z.object({
  email: z.string().email("Niepoprawny format adresu e-mail."),
  deadline: z.string().min(1, "Wybierz preferowany czas realizacji."),
  budget: z.string().min(1, "Wybierz orientacyjny budżet."),
  message: z.string().min(10, "Wiadomość musi mieć minimum 10 znaków."),
})

type ContactFormValues = z.infer<typeof contactSchema>

const CONTACT_INFO = [
  { icon: Mail, label: "E-MAIL", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
  { icon: Clock, label: "DOSTĘPNOŚĆ", value: "Kontakt 24/7", href: null },
]

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useHookForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("API Error")
      toast.success("TRANSMISJA_ZAKOŃCZONA. Odezwiemy się wkrótce.")
      reset()
    } catch (error) {
      toast.error("BŁĄD: UTRACONO_POŁĄCZENIE. Spróbuj ponownie.")
      console.error(error)
    }
  }

  return (
    <section id="contact" className="w-full py-16 md:py-24 bg-black relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-matrix/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-cyan/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl text-white font-bold">
            <span className="text-matrix">&gt;</span> ./wyslij_wiadomosc.sh
          </h2>
          <div className="w-24 h-1 bg-matrix mt-3 box-glow-cyan" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">

          {/* Left panel — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <div className="border border-matrix/25 bg-[#050505] p-6 flex-1">
              <p className="font-mono text-[10px] text-matrix tracking-widest mb-5 uppercase">{"// Dane kontaktowe"}</p>
              <div className="flex flex-col gap-5">
                {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3 group">
                    <div className="w-8 h-8 border border-matrix/30 flex items-center justify-center shrink-0 group-hover:border-matrix transition-colors duration-200 mt-0.5">
                      <Icon size={14} className="text-matrix" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-gray-600 tracking-widest mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="font-mono text-sm text-gray-200 hover:text-matrix transition-colors">
                          {value}
                        </a>
                      ) : (
                        <span className="font-mono text-sm text-gray-200">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-900">
                <p className="font-mono text-[10px] text-gray-600 mb-2 tracking-widest uppercase">{"// Czas odpowiedzi"}</p>
                <div className="flex items-end gap-2">
                  <span className="font-mono text-3xl font-black text-matrix">24h</span>
                  <span className="font-mono text-xs text-gray-500 mb-1">od otrzymania wiadomości</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-900">
                <p className="font-mono text-[10px] text-gray-600 mb-2 tracking-widest uppercase">{"// Model płatności"}</p>
                <div className="font-mono text-xs text-gray-400 leading-relaxed">
                  <span className="text-matrix font-bold">20%</span> na start projektu<br />
                  <span className="text-cyan font-bold">80%</span> po pełnej akceptacji
                </div>
              </div>
            </div>

            {/* Status indicator */}
            <div className="border border-matrix/20 bg-[#050505] px-5 py-4 flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2.5 h-2.5 rounded-full bg-matrix shrink-0"
              />
              <span className="font-mono text-xs text-gray-400">SYSTEM_ONLINE — przyjmujemy zapytania</span>
            </div>
          </motion.div>

          {/* Right panel — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="border border-matrix/25 bg-[#050505] overflow-hidden shadow-[0_0_60px_rgba(0,255,159,0.06)]">
              {/* Form header bar */}
              <div className="border-b border-matrix/20 px-6 py-3 bg-gradient-to-r from-matrix/10 to-transparent flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-matrix animate-pulse" />
                <span className="font-mono text-xs text-matrix tracking-widest">NOWE_ZAPYTANIE.EXE</span>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-6 md:p-8 space-y-6">
                {/* Email */}
                <div>
                  <label className="block font-mono text-[10px] text-gray-500 tracking-widest mb-2 uppercase">
                    <span className="text-matrix mr-1">01.</span> Adres e-mail
                  </label>
                  <input
                    {...register("email")}
                    className="w-full bg-black border border-gray-800 focus:border-matrix focus:shadow-[0_0_12px_rgba(0,255,159,0.2)] outline-none px-4 py-3 font-mono text-sm text-white transition-all duration-200 placeholder-gray-700"
                    placeholder="twoj@email.pl"
                  />
                  {errors.email && (
                    <p className="text-red-400 font-mono text-[10px] mt-1.5">! {errors.email.message}</p>
                  )}
                </div>

                {/* Deadline */}
                <div>
                  <label className="block font-mono text-[10px] text-gray-500 tracking-widest mb-3 uppercase">
                    <span className="text-matrix mr-1">02.</span> Czas realizacji
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DEADLINE_OPTIONS.map((opt) => (
                      <label key={opt} className="cursor-pointer">
                        <input type="radio" value={opt} {...register("deadline")} className="peer sr-only" />
                        <span className="block font-mono text-xs border border-gray-800 px-3 py-2 text-gray-500 peer-checked:border-matrix peer-checked:text-matrix peer-checked:bg-matrix/8 peer-checked:shadow-[0_0_10px_rgba(0,255,159,0.25)] hover:border-matrix/40 hover:text-gray-300 transition-all duration-200 cursor-pointer select-none">
                          {opt}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.deadline && (
                    <p className="text-red-400 font-mono text-[10px] mt-1.5">! {errors.deadline.message}</p>
                  )}
                </div>

                {/* Budget */}
                <div>
                  <label className="block font-mono text-[10px] text-gray-500 tracking-widest mb-3 uppercase">
                    <span className="text-cyan mr-1">03.</span> Orientacyjny budżet
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_OPTIONS.map((opt) => (
                      <label key={opt} className="cursor-pointer">
                        <input type="radio" value={opt} {...register("budget")} className="peer sr-only" />
                        <span className="block font-mono text-xs border border-gray-800 px-3 py-2 text-gray-500 peer-checked:border-cyan peer-checked:text-cyan peer-checked:bg-cyan/5 peer-checked:shadow-[0_0_10px_rgba(0,255,255,0.2)] hover:border-cyan/40 hover:text-gray-300 transition-all duration-200 cursor-pointer select-none">
                          {opt}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.budget && (
                    <p className="text-red-400 font-mono text-[10px] mt-1.5">! {errors.budget.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block font-mono text-[10px] text-gray-500 tracking-widest mb-2 uppercase">
                    <span className="text-matrix mr-1">04.</span> Opis projektu
                  </label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    className="w-full bg-black border border-gray-800 focus:border-matrix focus:shadow-[0_0_12px_rgba(0,255,159,0.2)] outline-none px-4 py-3 font-mono text-sm text-white transition-all duration-200 resize-none placeholder-gray-700"
                    placeholder="Opisz projekt – czego potrzebujesz, jaki efekt chcesz osiągnąć..."
                  />
                  {errors.message && (
                    <p className="text-red-400 font-mono text-[10px] mt-1.5">! {errors.message.message}</p>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 font-mono font-bold uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-3 ${
                      isSubmitting
                        ? "bg-gray-900 text-gray-600 cursor-not-allowed border border-gray-800"
                        : "cursor-pointer border border-matrix text-matrix hover:bg-matrix hover:text-black shadow-[0_0_20px_rgba(0,255,159,0.15)] hover:shadow-[0_0_35px_rgba(0,255,159,0.4)]"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="inline-block w-4 h-4 border border-current border-t-transparent rounded-full"
                        />
                        SZYFROWANIE_DANYCH...
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        WYŚLIJ_WIADOMOŚĆ
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
