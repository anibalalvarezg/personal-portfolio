"use client"

import { useLocalizedData } from "@/lib/use-localized-data"
import { useI18n } from "@/lib/i18n"
import { ProjectPrint } from "@/components/project-print"

export function Projects() {
  const { projectsData } = useLocalizedData()
  const { t } = useI18n()

  return (
    <section id="proyectos" aria-labelledby="projects-heading" className="mx-auto max-w-6xl px-6 pb-12 lg:px-8">
      <h2 id="projects-heading" className="mb-10">{t("projects.title")}</h2>
      <div className="grid gap-14 md:grid-cols-3 md:gap-6 lg:gap-10">
        {projectsData.map(project => (
          <article key={project.id} className="flex flex-col">
            <div className="stamp">
              <div>
                <p>{project.company}</p>
                <ProjectPrint id={project.id} />
              </div>
            </div>
            <h3 className="mb-3 text-xl font-semibold leading-tight tracking-tight lg:text-2xl">{project.title}</h3>
            <p className="mb-5 leading-relaxed">{project.description}</p>
            <p className="mt-auto border-t pt-3 text-sm leading-relaxed text-muted-foreground">{project.stack.join(" · ")}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
