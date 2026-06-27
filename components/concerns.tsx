import { Card } from "@/components/ui/card"
import { CloudRain, Building2, Trees, AlertTriangle, Bug, Search } from "lucide-react"

const concerns = [
  { icon: CloudRain, text: "台風や強風のあと、屋根や雨樋が心配" },
  { icon: Building2, text: "外壁のひび割れや汚れが気になる" },
  { icon: Trees, text: "雨樋の詰まりや落ち葉が気になる" },
  { icon: AlertTriangle, text: "訪問業者に修理をすすめられて不安" },
  { icon: Bug, text: "害虫や害獣の気配がある" },
  { icon: Search, text: "修理が必要かどうか、まずは状態を見てほしい" },
]

export function Concerns() {
  return (
    <section className="bg-muted/50 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">こんなお悩みありませんか？</h2>
          <p className="mt-3 text-pretty text-sm text-muted-foreground sm:text-base">
            ひとつでも当てはまったら、まずは点検だけでもお気軽にご相談ください。
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {concerns.map(({ icon: Icon, text }) => (
            <Card
              key={text}
              className="flex items-start gap-4 border-border p-5 transition-shadow hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="pt-1 text-pretty text-[15px] font-medium leading-relaxed text-foreground">{text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
