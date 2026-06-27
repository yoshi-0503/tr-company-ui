import { MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { LINE_URL } from "@/lib/site"

interface LineButtonProps {
  children?: React.ReactNode
  className?: string
  size?: "default" | "lg"
}

export function LineButton({ children = "LINEで無料相談する", className, size = "default" }: LineButtonProps) {
  return (
    <a
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-line font-bold text-line-foreground shadow-md shadow-line/30 transition-all hover:brightness-105 hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line focus-visible:ring-offset-2",
        size === "lg" ? "px-8 py-4 text-base sm:text-lg" : "px-6 py-3 text-sm sm:text-base",
        className,
      )}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      {children}
    </a>
  )
}
