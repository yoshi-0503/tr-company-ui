import { MessageCircle } from "lucide-react"
import { LineButton } from "@/components/line-button"

export function FinalCta() {
  return (
    <section className="bg-primary py-14 text-primary-foreground md:py-20">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/15">
          <MessageCircle className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-balance text-2xl font-bold leading-snug sm:text-3xl">
          住まいの気になる箇所、まずはLINEでご相談ください
        </h2>
        <p className="mt-4 text-pretty text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
          屋根・外壁・雨樋など、普段見えにくい場所の不安を写真付きでわかりやすく確認します。点検だけのご相談も歓迎です。
        </p>
        <div className="mt-7 flex justify-center">
          <LineButton size="lg" className="w-full sm:w-auto">
            LINEで無料相談する
          </LineButton>
        </div>
      </div>
    </section>
  )
}
