import { CheckCircle2 } from "lucide-react"

const points = [
  "点検だけの相談でも大丈夫です",
  "無理な契約や強引な営業は行いません",
  "修繕が必要な場合は、状態を説明したうえで見積をご案内します",
  "個人情報や建物写真の取り扱いにも配慮します",
  "保険申請に関する判断は、契約内容や保険会社の確認が必要です",
]

export function Assurance() {
  return (
    <section className="bg-accent/40 py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">安心してご相談いただくために</h2>
          <p className="mt-3 text-pretty text-sm text-muted-foreground sm:text-base">
            はじめての方にも安心していただけるよう、次のことを大切にしています。
          </p>
        </div>

        <ul className="mt-8 space-y-3">
          {points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 shadow-sm"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-soft-green" aria-hidden="true" />
              <span className="text-pretty text-[15px] leading-relaxed text-foreground">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
