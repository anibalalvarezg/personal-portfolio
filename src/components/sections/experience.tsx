"use client"

import { useLocalizedData } from "@/lib/use-localized-data"
import { useI18n } from "@/lib/i18n"

export function Experience() {
  const { professionalExperience } = useLocalizedData()
  const { t } = useI18n()

  return (
    <section
      id="experiencia"
      className="py-12 md:py-16"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          className="flex items-center gap-3 mb-8"
        >
          <h2 id="experience-heading" className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {t("experience.title")}
          </h2>
        </div>

        <div className="divide-y border-y">
          {professionalExperience.map((exp) => (
            <article key={exp.company} className="grid gap-4 py-7 sm:grid-cols-[1fr_2fr] sm:gap-8">
              <div>
                <h3 className="text-xl font-semibold">{exp.company}</h3>
                <p className="mt-1 text-primary">{exp.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{exp.period}</p>
              </div>
              <div className="max-w-prose space-y-3 leading-relaxed">
                {exp.descriptions.map((description) => <p key={description}>{description}</p>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
