"use client"

import { useLocalizedData } from "@/lib/use-localized-data"
import { useI18n } from "@/lib/i18n"

export function Experience() {
  const { professionalExperience } = useLocalizedData()
  const { t } = useI18n()

  return (
    <section id="experiencia" aria-labelledby="experience-heading" className="index-spread mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
      <h2 id="experience-heading" className="mb-9 text-3xl md:text-4xl">{t("experience.title")}</h2>
      <ol>
        {professionalExperience.map(exp => (
          <li key={exp.company} className="relative grid gap-3 pb-10 pl-7 last:pb-0 sm:grid-cols-[1fr_1.55fr] sm:gap-6 sm:pl-8 before:absolute before:top-3 before:left-1.5 before:h-full before:border-l before:border-primary/40 last:before:hidden">
            <div>
              <span aria-hidden className="absolute top-1 left-0 size-[13px] rounded-full border-2 border-primary bg-background ring-4 ring-background [li:first-child_&]:border-[#e56c42] [li:first-child_&]:bg-[#e56c42]" />
              <p className="font-mono text-sm text-primary">{exp.period}</p>
              <h3 className="mt-2 text-xl font-semibold">{exp.company}</h3>
              <p className="mt-1 text-muted-foreground">{exp.role}</p>
            </div>
            <p className="max-w-prose leading-relaxed">{exp.descriptions.join(" ")}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
