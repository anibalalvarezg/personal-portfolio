"use client"

import { Postmark } from "@/components/postmark"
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
        <div className="mb-9 flex items-center justify-between gap-3">
          <div>
            <h2 id="contact-heading">{t("contact.title")}</h2>
            <p className="mt-4 text-sm sm:text-base">{t("contact.available")}</p>
          </div>
          <Postmark />
        </div>
        {email && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={`mailto:${email}`} aria-label={t("contact.email", { email })}
              className="font-serif text-[clamp(1rem,6.8vw,4.7rem)] tracking-[-0.04em] underline decoration-1 underline-offset-8 hover:decoration-2">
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
