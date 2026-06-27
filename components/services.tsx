import { Card, CardContent } from "@/components/ui/card"
import { ClipboardCheck, Home, Plane, FileImage, Wrench, FileText, Bug, Sparkles } from "lucide-react"

const services = [
  {
    icon: ClipboardCheck,
    title: "建物外観の無料点検",
    desc: "住まいの外回りの状態を、無料でていねいに確認します。",
  },
  {
    icon: Home,
    title: "屋根・外壁・雨樋・付帯部の確認",
    desc: "屋根や外壁、雨樋、付帯部など、傷みやすい箇所を幅広くチェックします。",
  },
  {
    icon: Plane,
    title: "ドローンを活用した点検",
    desc: "高所や見えにくい屋根まわりも、ドローンを活用して安全に確認します。",
  },
  {
    icon: FileImage,
    title: "写真付き報告書の作成",
    desc: "点検結果を写真付きでまとめ、わかりやすくご報告します。",
  },
  {
    icon: Wrench,
    title: "修繕の見積相談・職人手配",
    desc: "修繕が必要な場合は、内容をご説明したうえで見積や職人の手配をご相談いただけます。",
  },
  {
    icon: FileText,
    title: "火災保険申請時の資料整理サポート",
    desc: "被害箇所の写真撮影や、申請時に必要となる報告資料の整理をサポートします。",
  },
  {
    icon: Bug,
    title: "害虫・害獣対策のご相談",
    desc: "建物まわりの害虫や害獣でお困りの際も、状況に応じてご相談いただけます。",
  },
  {
    icon: Sparkles,
    title: "建物まわりの清掃相談",
    desc: "雨樋の詰まりや建物まわりの清掃についても、お気軽にご相談ください。",
  },
]

export function Services() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">TRカンパニーでできること</h2>
          <p className="mt-3 text-pretty text-sm text-muted-foreground sm:text-base">
            点検から報告、必要に応じた修繕・清掃・資料整理のご相談まで対応します。
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="h-full border-border transition-shadow hover:shadow-md">
              <CardContent className="flex h-full flex-col p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-pretty text-base font-bold leading-snug text-foreground">{title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
