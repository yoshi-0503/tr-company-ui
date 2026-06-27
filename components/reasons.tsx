import Image from "next/image"
import { Camera, Eye, Plane, HandHeart, FileCheck, MapPin } from "lucide-react"

const reasons = [
  { icon: Camera, title: "写真付きでわかりやすく説明", desc: "状態を写真でお見せしながら、ていねいにご説明します。" },
  { icon: Eye, title: "見えにくい場所も確認", desc: "普段見えにくい屋根や雨樋まわりまでしっかり確認します。" },
  { icon: Plane, title: "ドローン点検に対応", desc: "高所もドローンを活用し、安全に状態を確認します。" },
  { icon: HandHeart, title: "無理な営業は行いません", desc: "点検だけのご相談でも歓迎です。強引な勧誘はいたしません。" },
  { icon: FileCheck, title: "必要なときだけご相談", desc: "必要な場合のみ、修繕・清掃・保険申請資料の整理をご相談いただけます。" },
  { icon: MapPin, title: "地域密着で対応", desc: "福津市周辺を中心に、地域に根ざしてていねいに対応します。" },
]

export function Reasons() {
  return (
    <section className="bg-secondary/40 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">選ばれる理由</h2>
          <p className="mt-3 text-pretty text-sm text-muted-foreground sm:text-base">
            安心してご相談いただけるよう、点検と説明のていねいさを大切にしています。
          </p>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-border shadow-lg shadow-primary/10">
            <Image
              src="/images/drone-inspection.png"
              alt="ドローンを活用した屋根まわりの点検"
              width={680}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="rounded-xl border border-border bg-background p-5 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-pretty text-[15px] font-bold leading-snug text-foreground">{title}</h3>
                <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
