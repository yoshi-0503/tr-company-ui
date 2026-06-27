import { Home, MapPin, MessageCircle } from "lucide-react"
import { LineButton } from "@/components/line-button"
import { COMPANY } from "@/lib/site"

const serviceList = [
  "建物外観の無料点検",
  "屋根・外壁・雨樋・付帯部の確認",
  "ドローンを活用した点検",
  "写真付き報告書の作成",
  "修繕の見積相談・職人手配",
  "火災保険申請時の資料整理サポート",
  "害虫・害獣対策のご相談",
  "建物まわりの清掃相談",
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Home className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold">{COMPANY.name}</span>
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-background/70">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {COMPANY.address}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-background/70">{COMPANY.area}</p>
        </div>

        <div>
          <h3 className="text-sm font-bold">サービス内容</h3>
          <ul className="mt-4 space-y-2 text-sm text-background/70">
            {serviceList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold">お問い合わせ</h3>
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-background/70">
            <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            点検だけのご相談も歓迎です。LINEからお気軽にお問い合わせください。
          </p>
          <div className="mt-4">
            <LineButton>LINEで無料相談する</LineButton>
          </div>
        </div>
      </div>

      <div className="border-t border-background/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-background/60">
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
