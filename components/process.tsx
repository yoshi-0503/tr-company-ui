import { MessageCircle, CalendarCheck, Search, FileImage, Handshake } from "lucide-react"

const steps = [
  { icon: MessageCircle, title: "LINEまたは電話で相談", desc: "気になる箇所をお聞かせください。写真を送っていただくことも可能です。" },
  { icon: CalendarCheck, title: "日程調整", desc: "ご都合に合わせて点検の日程を調整します。" },
  { icon: Search, title: "現地で外観点検", desc: "屋根・外壁・雨樋など外回りの状態を確認します。" },
  { icon: FileImage, title: "写真付きで結果を報告", desc: "点検結果を写真付きでわかりやすくご報告します。" },
  { icon: Handshake, title: "必要に応じてご相談", desc: "必要な場合のみ、修繕・清掃・資料整理をご相談いただけます。" },
]

export function Process() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">点検の流れ</h2>
          <p className="mt-3 text-pretty text-sm text-muted-foreground sm:text-base">
            ご相談から報告まで、わかりやすい流れで進めます。
          </p>
        </div>

        <ol className="mt-8 space-y-4">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <li
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-border bg-background p-5 shadow-sm"
            >
              <div className="flex flex-col items-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="pt-0.5">
                <p className="text-xs font-bold uppercase tracking-wide text-soft-blue">STEP {i + 1}</p>
                <h3 className="mt-0.5 text-pretty text-base font-bold text-foreground sm:text-lg">{title}</h3>
                <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
