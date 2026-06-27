import { Home } from "lucide-react"
import { LineButton } from "@/components/line-button"
import { COMPANY } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Home className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="text-lg font-bold text-foreground">{COMPANY.name}</p>
            <p className="text-[11px] text-muted-foreground">福津市周辺の住まいの外観点検</p>
          </div>
        </div>
        <div className="hidden sm:block">
          <LineButton>LINEで無料相談する</LineButton>
        </div>
      </div>
    </header>
  )
}
