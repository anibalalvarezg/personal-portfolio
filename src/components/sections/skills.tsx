"use client"

import { useLocalizedData } from "@/lib/use-localized-data"
import { useI18n } from "@/lib/i18n"

export function Skills() {
  const { skillsData } = useLocalizedData()
  const { t } = useI18n()
  const categories = skillsData.other?.length
    ? [...skillsData.categories, { id: "other", name: t("skills.otherTitle"), skills: skillsData.other }]
    : skillsData.categories

  return (
    <section id="skills" className="py-12 md:py-16" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <h2 id="skills-heading" className="mb-6 text-3xl font-semibold tracking-tight md:text-4xl">
          {t("skills.title")}
        </h2>
        <dl className="grid gap-x-12 sm:grid-cols-2">
          {categories.map(({ id, name, skills }) => (
            <div key={id} className="border-t py-5">
              <dt className="mb-2 font-medium text-primary">{name}</dt>
              <dd className="leading-relaxed text-muted-foreground">{skills.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
