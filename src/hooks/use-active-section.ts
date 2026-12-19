"use client"

import { useEffect, useState } from "react"

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const sections = sectionIds.map(id => document.getElementById(id))
    let frame = 0

    function update() {
      frame = 0
      // The final section can be too short to reach the navigation bar.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const marker = Math.max(84, window.innerHeight * 0.22)
      let active = ""
      for (const section of sections) {
        if (section && (atEnd || section.getBoundingClientRect().top <= marker)) {
          active = section.id
        }
      }
      setActiveSection(active)
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.body)
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate)
    scheduleUpdate()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
    }
  }, [sectionIds])

  return activeSection
}
