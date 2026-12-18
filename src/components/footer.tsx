"use client"

import { ArrowUp } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-6 py-4 text-sm text-muted-foreground lg:px-8">
        <p>© {new Date().getFullYear()} Aníbal Álvarez</p>
        <a href="#main-content" className="inline-flex min-h-11 items-center gap-2 hover:text-primary hover:underline">
          {t("footer.backToTop")}
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
