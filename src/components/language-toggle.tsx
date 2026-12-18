"use client"

import { useI18n } from "@/lib/i18n"

export function LanguageToggle() {
  const { locale, setLocale, t } = useI18n()
  const nextLocale = locale === "es" ? "en" : "es"

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale)}
      aria-label={t(nextLocale === "en" ? "language.english" : "language.spanish")}
      className="grid size-11 place-items-center rounded-md text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      {nextLocale.toUpperCase()}
    </button>
  )
}
