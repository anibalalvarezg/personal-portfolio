"use client"

import { ProjectPrint } from "@/components/project-print"
import { ArrowUpRight } from "lucide-react"
import { useLocalizedData } from "@/lib/use-localized-data"
import { useI18n } from "@/lib/i18n"

export function Publications() {
  const { publicationsData } = useLocalizedData()
  const { t } = useI18n()

  return (
    <section id="publicaciones" aria-labelledby="publications-heading" className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
      <div className="mb-8 grid grid-cols-[1fr_auto] items-center gap-4 md:gap-x-8">
        <h2 id="publications-heading" className="text-3xl md:text-4xl">{t("publications.title")}</h2>
        <div className="max-w-[23vw] md:row-span-2 [&>svg]:max-w-full">
          <ProjectPrint id="bicycle" />
        </div>
        <p className="col-span-full max-w-xl text-lg leading-relaxed md:col-span-1">{t("publications.intro")}</p>
      </div>
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        {publicationsData.map(publication => (
          <article key={publication.link} className="border-t pt-5">
            <p className="font-mono text-sm text-primary">
              {[publication.date, publication.type, publication.venue].filter(Boolean).join(" · ")}
            </p>
            <h3 lang="en" className="my-3 text-xl leading-snug font-medium">
              <a href={publication.link} target="_blank" rel="noopener noreferrer"
                className="hover:text-primary hover:underline underline-offset-4">
                {publication.title} <ArrowUpRight aria-hidden className="inline size-5 text-primary" />
              </a>
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{publication.authors}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
