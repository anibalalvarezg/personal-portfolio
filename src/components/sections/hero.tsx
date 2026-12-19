"use client"

import { ArrowDown, Download } from "lucide-react"
import { Andes } from "@/components/andes"
import { useI18n } from "@/lib/i18n"
import { useLocalizedData } from "@/lib/use-localized-data"

export function Hero() {
  const { personalData } = useLocalizedData()
  const { t } = useI18n()
  const [firstName, surname] = personalData.name.split(" ")

  return (
    <section aria-labelledby="hero-heading" className="cover">
      <h1 id="hero-heading">{firstName} <em>{surname}</em></h1>
      <div className="landscape"><Andes /></div>
      <div className="cover-note mx-auto grid max-w-6xl items-start gap-5 px-6 py-8 md:grid-cols-[1fr_1.6fr_auto] md:gap-10 lg:px-8 lg:py-10">
        <div className="text-primary">
          <p className="text-lg font-semibold tracking-tight">Frontend Developer</p>
          <p className="mt-1 text-sm">{t("hero.title")} · {personalData.location}</p>
        </div>
        <p className="max-w-[48ch] leading-relaxed lg:text-lg">{t("hero.focus")}</p>
        <div className="flex flex-wrap gap-x-6 text-sm font-medium md:flex-col">
          <a href="#proyectos" className="flex min-h-11 items-center justify-between gap-4 border-b border-current hover:text-primary">
            {t("hero.ctaProjects")} <ArrowDown size={16} aria-hidden />
          </a>
          <a href="/Anibal_Alvarez.pdf" download="CV-Anibal-Alvarez-Gonzalez.pdf" className="flex min-h-11 items-center justify-between gap-4 hover:text-primary">
            {t("hero.ctaCv")} <Download size={16} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
