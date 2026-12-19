"use client"

import { useI18n } from "@/lib/i18n"
import { useLocalizedData } from "@/lib/use-localized-data"
import { useState } from "react"
import { ArrowUpRight, Copy, Check } from "lucide-react"

export function Contact() {
  const [copyState, setCopyState] = useState<"copy" | "copied" | "manual">("copy")
  const { t } = useI18n()
  const { personalData } = useLocalizedData()
  const email = personalData.contacts.find(c => c.type === "email")?.value

  return (
    <section id="contacto" className="mt-10 bg-primary text-primary-foreground" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <h2 id="contact-heading" className="text-3xl md:text-4xl">{t("contact.title")}</h2>
        <p className="mt-3 mb-6">{t("contact.available")}</p>
        {email && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={`mailto:${email}`} aria-label={t("contact.email", { email })}
              className="text-[clamp(1rem,5.6vw,4rem)] tracking-[-0.05em] underline decoration-1 underline-offset-8 hover:decoration-2">
              {email}
            </a>
            <button
              type="button"
              className="inline-flex min-h-11 items-center gap-2 text-sm hover:underline underline-offset-4"
              onBlur={() => setCopyState("copy")}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email)
                  setCopyState("copied")
                } catch {
                  setCopyState("manual")
                }
              }}
            >
              {copyState === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
              <span aria-live="polite">{t(`contact.${copyState}`)}</span>
            </button>
          </div>
        )}
        <div className="mt-7 flex gap-6">
          {personalData.contacts.filter(c => c.type === "github" || c.type === "linkedin").map(c => (
            <a key={c.type} href={`https://${c.value}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 hover:underline underline-offset-4">
              {c.type === "github" ? "GitHub" : "LinkedIn"} <ArrowUpRight aria-hidden size={16} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
