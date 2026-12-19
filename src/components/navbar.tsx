"use client"

import { useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Menu, Moon, Sun, X } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { useActiveSection } from "@/hooks/use-active-section"
import { LanguageToggle } from "./language-toggle"

const sections = [
  { id: "proyectos", key: "nav.projects" },
  { id: "publicaciones", key: "nav.publications" },
  { id: "skills", key: "nav.skills" },
  { id: "experiencia", key: "nav.experience" },
  { id: "sobre-mi", key: "nav.about" },
  { id: "contacto", key: "nav.contact" },
]
const sectionIds = sections.map(({ id }) => id)

export function Navbar() {
  const { t } = useI18n()
  const { setTheme, resolvedTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const links = sections.map(({ id, key }) => ({ id, label: t(key) }))
  const active = useActiveSection(sectionIds)

  const renderLinks = () => links.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id ? "location" : undefined}
      className="flex min-h-11 items-center rounded-md px-2 text-sm text-muted-foreground hover:text-foreground aria-[current=location]:font-semibold aria-[current=location]:text-primary"
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </a>
  ))

  return (
    <nav
      aria-label={t("nav.label")}
      className="sticky top-0 z-40 border-b bg-background"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-6 lg:px-8">
        <a href="#main-content" className="flex min-h-11 items-center font-semibold hover:text-primary" onClick={() => setMenuOpen(false)}>
          <span aria-label="Aníbal Álvarez" className="font-serif text-3xl italic tracking-[-0.12em] text-primary">AÁ</span>
        </a>
        <div className="hidden gap-1 lg:flex">{renderLinks()}</div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="grid size-11 place-items-center rounded-md text-primary hover:bg-muted"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <span className="dark:hidden">
              <Moon size={19} aria-hidden />
              <span className="sr-only">{t("theme.dark")}</span>
            </span>
            <span className="hidden dark:block">
              <Sun size={19} aria-hidden />
              <span className="sr-only">{t("theme.light")}</span>
            </span>
          </button>
          <LanguageToggle />
          <button
            ref={menuButton}
            type="button"
            className="grid size-11 place-items-center rounded-md hover:bg-muted lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="mobile-navigation" hidden={!menuOpen} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b bg-background px-6 py-2 lg:hidden">
        {renderLinks()}
      </div>
    </nav>
  )
}
