import { LineButton } from "@/components/line-button"

export function FloatingCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 px-4 py-3 backdrop-blur sm:hidden">
      <LineButton className="w-full" size="lg">
        LINEで無料相談する
      </LineButton>
    </div>
  )
}
