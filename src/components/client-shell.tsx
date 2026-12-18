import { Navbar } from "@/components/navbar"
import { SkipToContent } from "@/components/skip-to-content"

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipToContent />
      <Navbar />
      {children}
    </>
  )
}
