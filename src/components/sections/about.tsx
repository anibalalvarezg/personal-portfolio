"use client"

import { useLocalizedData } from "@/lib/use-localized-data"
import { useI18n } from "@/lib/i18n"

export function About() {
  const { educationData, interestAreas } = useLocalizedData()
  const { t } = useI18n()

  return (
    <section
      id="sobre-mi"
      className="py-12 md:py-16"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          className="flex items-center gap-3 mb-8"
        >
          <h2 id="about-heading" className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {t("about.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* About Text */}
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {t("about.summary")}
            </p>

            {/* Interest Areas */}
            <div className="mb-8">
              <h3 className="font-semibold mb-4">
                {t("about.interestsTitle")}
              </h3>
              <p className="leading-relaxed">{interestAreas.join(" · ")}</p>
            </div>

            <h3 className="mb-3 font-semibold">{t("about.languages")}</h3>
            <p>{t("about.proficiency")}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-6 flex items-center gap-2">
              {t("about.educationTitle")}
            </h3>

            <div className="space-y-6">
              {educationData.map((edu, index) => (
                <div
                  key={index}
                  className="border-t pt-5"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h4 className="font-bold text-foreground">{edu.degree}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm text-primary">{edu.period}</span>
                  </div>
                  {edu.description && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
