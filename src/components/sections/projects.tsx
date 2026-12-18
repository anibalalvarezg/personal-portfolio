"use client"

import { useLocalizedData } from "@/lib/use-localized-data"
import { useI18n } from "@/lib/i18n"
import { ProjectPrint } from "@/components/project-print"

export function Projects() {
  const { projectsData } = useLocalizedData()
  const { t } = useI18n()

  return (
    <section id="proyectos" aria-labelledby="projects-heading" className="mx-auto max-w-6xl px-6 pt-8 pb-12 md:pt-0 lg:px-8">
      <h2 id="projects-heading" className="mb-6 text-3xl md:text-4xl">{t("projects.title")}</h2>
      <div className="divide-y border-y">
        {projectsData.map(project => (
          <article key={project.id} className="grid grid-cols-[1fr_auto] items-center gap-5 py-8 md:grid-cols-[auto_1fr] md:gap-x-12 md:gap-y-3 lg:grid-cols-[auto_1fr_2fr]">
            <div className="md:col-start-2 md:row-start-1">
              <p className="mb-2 font-mono text-sm text-primary">{project.company}</p>
              <h3 className="text-xl font-semibold leading-tight text-balance lg:text-2xl">{project.title}</h3>
            </div>
            <div className="md:col-start-1 md:row-span-2 md:row-start-1 lg:row-span-1">
              <ProjectPrint id={project.id} />
            </div>
            <div className="col-span-full space-y-3 md:col-start-2 md:col-end-3 md:row-start-2 lg:col-start-3 lg:col-end-4 lg:row-start-1">
              <p className="leading-relaxed">{project.description}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{project.stack.join(" · ")}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
