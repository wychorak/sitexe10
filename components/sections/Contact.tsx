"use client"
import { motion } from "motion/react"
import { useForm as useHookForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { SITE_CONFIG } from "@/lib/constants"

const DEADLINE_OPTIONS = ["do 2 tygodni", "do 1 miesiąca", "1-3 miesiące", "3-6 miesięcy", "elastycznie"]
const BUDGET_OPTIONS = ["< 2 000 PLN", "2 000 – 5 000 PLN", "5 000 – 15 000 PLN", "15 000 – 50 000 PLN", "> 50 000 PLN"]

const contactSchema = z.object({
  email: z.string().email("Niepoprawny format adresu e-mail."),
  deadline: z.string().min(1, "Wybierz preferowany czas realizacji."),
  budget: z.string().min(1, "Wybierz orientacyjny budzet."),
  message: z.string().min(10, "Wiadomosc musi miec minimum 10 znakow."),
})

type ContactFormValues = z.infer<typeof contactSchema>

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
      toast.success("TRANSMISJA_ZAKONCZONA. Odezwiemy sie wkrotce.")
      reset()
    } catch (error) {
      toast.error("BLAD: UTRACONO_POLACZENIE. Sprawdz konsole.")
      console.error(error)
    }
  }

  return (
    <section id="contact" className="w-full py-16 md:py-24 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-matrix/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl mx-auto border border-matrix/30 bg-[#050505] p-6 sm:p-8 md:p-12 shadow-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <h2 className="font-mono text-2xl sm:text-3xl font-black text-white mb-2 uppercase">NAPISZ DO NAS</h2>
            <p className="font-mono text-gray-500 text-xs sm:text-sm">Opisz projekt. Odpowiemy w 24h.</p>
            <p className="font-mono text-matrix text-xs mt-3">DIRECT: {SITE_CONFIG.email}</p>
          </motion.div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block font-mono text-xs text-gray-400 mb-2">ADRES_POCZTOWY</label>
              <input
                {...register("email")}
                className="w-full bg-black border border-gray-800 focus:border-matrix focus:ring-1 focus:ring-matrix outline-none p-3 font-mono text-sm text-white transition-all"
                placeholder="twoj@email.pl"
              />
              {errors.email && <p className="text-red-500 font-mono text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-xs text-gray-400 mb-2">CZAS_REALIZACJI</label>
              <div className="flex flex-wrap gap-2">
                {DEADLINE_OPTIONS.map((opt) => (
                  <label key={opt} className="cursor-pointer">
                    <input type="radio" value={opt} {...register("deadline")} className="peer sr-only" />
                    <span className="block font-mono text-xs border border-gray-700 px-3 py-2 text-gray-400 peer-checked:border-matrix peer-checked:text-matrix peer-checked:shadow-[0_0_8px_rgba(0,255,159,0.3)] hover:border-matrix/50 hover:text-gray-200 transition-all cursor-pointer select-none">
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
              {errors.deadline && <p className="text-red-500 font-mono text-xs mt-1">{errors.deadline.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-xs text-gray-400 mb-2">ORIENTACYJNY_BUDZET</label>
              <div className="flex flex-wrap gap-2">
                {BUDGET_OPTIONS.map((opt) => (
                  <label key={opt} className="cursor-pointer">
                    <input type="radio" value={opt} {...register("budget")} className="peer sr-only" />
                    <span className="block font-mono text-xs border border-gray-700 px-3 py-2 text-gray-400 peer-checked:border-cyan peer-checked:text-cyan peer-checked:shadow-[0_0_8px_rgba(0,255,255,0.2)] hover:border-cyan/50 hover:text-gray-200 transition-all cursor-pointer select-none">
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
              {errors.budget && <p className="text-red-500 font-mono text-xs mt-1">{errors.budget.message}</p>}
            </div>

            <div>
              <label className="block font-mono text-xs text-gray-400 mb-2">WIADOMOSC</label>
              <textarea
                {...register("message")}
                rows={4}
                className="w-full bg-black border border-gray-800 focus:border-matrix focus:ring-1 focus:ring-matrix outline-none p-3 font-mono text-sm text-white transition-all resize-none"
                placeholder="Opisz projekt, czego potrzebujesz..."
              />
              {errors.message && <p className="text-red-500 font-mono text-xs mt-1">{errors.message.message}</p>}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 font-mono font-bold uppercase tracking-widest transition-all ${
                  isSubmitting
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "cursor-pointer border border-matrix text-matrix hover:bg-matrix hover:text-black shadow-[0_0_15px_rgba(0,255,159,0.2)]"
                }`}
              >
                {isSubmitting ? "SZYFROWANIE_DANYCH..." : "WYSLIJ_WIADOMOSC"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
