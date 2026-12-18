"use client"

import type { CSSProperties } from "react"
import { ArrowDown, Download } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { useLocalizedData } from "@/lib/use-localized-data"

// Draw successive profiles of the range, leaving the paper visible between strokes.
const profiles = Array.from({ length: 68 }, (_, row) => {
  const depth = row / 67
  const points = Array.from({ length: 201 }, (_, i) => {
    const x = i / 200
    const peak = (center: number, width: number) =>
      Math.max(0, 1 - Math.abs(x - center) / width)
    const ridge = Math.max(
      102 * peak(.24 + depth * .22, .26),
      191 * peak(.54 - depth * .32, .33),
      132 * peak(.69 + depth * .27, .24),
      72 * peak(.84 - depth * .3, .16)
    )
    const noise = [29, 57, 119, 247, 507].reduce((sum, f) =>
      sum + 310 / f * Math.sin(f * x + depth * Math.sqrt(f) + Math.sin(x * f * .47)), 0)
    const height = (ridge + noise) * (1 - depth) + 48 * depth * Math.sin(x * 9 + depth * 4)
    return [i * 2.5, 335 - 128 * (1 - depth) - height] as const
  })
  return points.map(([x, y], i) => (i ? "L" : "M") + x + " " + y.toFixed(1)).join("")
})

export function Hero() {
  const { personalData } = useLocalizedData()
  const { t } = useI18n()

  return (
    <section aria-labelledby="hero-heading" className="mx-auto grid max-w-6xl items-center gap-6 px-6 pt-12 pb-6 md:grid-cols-[1.16fr_1fr] md:py-20 lg:px-8 lg:py-24">
      <div>
        <h1 id="hero-heading" className="text-[clamp(2.6rem,7.1vw,5.75rem)] leading-[1.08]">
          {personalData.name}
        </h1>
        <p className="mt-3 font-medium text-primary">{t("hero.title")} · {personalData.location}</p>
        <p className="mt-6 max-w-[43ch] text-lg leading-relaxed">{t("hero.focus")}</p>
        <div className="mt-5 flex flex-wrap gap-x-7 text-sm font-semibold">
          <a href="#proyectos" className="flex min-h-11 items-center gap-2 border-b border-current text-primary hover:text-foreground">
            {t("hero.ctaProjects")} <ArrowDown size={16} aria-hidden />
          </a>
          <a href="/Anibal_Alvarez.pdf" download="CV-Anibal-Alvarez-Gonzalez.pdf" className="flex min-h-11 items-center gap-2 hover:text-primary">
            {t("hero.ctaCv")} <Download size={16} aria-hidden />
          </a>
        </div>
      </div>
      <svg viewBox="0 0 500 275" aria-hidden="true" className="hero-mountain overflow-hidden w-full max-w-md justify-self-center text-primary md:max-w-none">
        <circle className="hero-mountain-sun" cx="365" cy="85" r="59" fill="#e56c42" />
        <g className="hero-mountain-ridges" stroke="currentColor" strokeWidth="1.2" fill="var(--background)">
          {profiles.map((path, i) => (
            <path
              key={i}
              className="hero-mountain-profile"
              style={{ "--profile-delay": Math.floor(i / 4) * 28 + "ms" } as CSSProperties}
              d={path + "V410H0Z"}
            />
          ))}
        </g>
      </svg>
    </section>
  )
}
