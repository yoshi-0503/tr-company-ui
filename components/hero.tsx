import Image from "next/image"
import { Camera, MapPin, ShieldCheck } from "lucide-react"
import { LineButton } from "@/components/line-button"
import { LINE_URL } from "@/lib/site"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-accent/60 to-background">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-12 pt-10 md:grid-cols-2 md:gap-10 md:pb-20 md:pt-16">
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground sm:text-sm">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            福津市・宗像市・古賀市・新宮町 対応
          </span>

          <h1 className="mt-4 text-balance text-3xl font-black leading-tight text-foreground sm:text-4xl md:text-5xl">
            福津市周辺の住まいの
            <br />
            <span className="text-primary">無料外観点検</span>
          </h1>

          <p className="mt-4 text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">
            屋根・外壁・雨樋など、普段見えにくい場所を
            <br className="hidden sm:block" />
            写真付きでわかりやすくご報告します。
          </p>

          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
            台風後の不安、外壁のひび割れ、雨樋の詰まり、訪問業者からの修理提案など、住まいの気になることをお気軽にご相談ください。
          </p>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:items-start">
            <LineButton size="lg" className="w-full sm:w-auto">
              LINEで無料相談する
            </LineButton>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary px-7 py-4 text-base font-bold text-primary transition-colors hover:bg-primary/5 sm:w-auto"
            >
              無料点検について相談する
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-foreground/80 md:justify-start">
            <li className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-soft-green" aria-hidden="true" />
              無理な営業はしません
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Camera className="h-4 w-4 text-soft-green" aria-hidden="true" />
              写真付きでご報告
            </li>
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-soft-green" aria-hidden="true" />
              地域密着で対応
            </li>
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-border shadow-xl shadow-primary/10">
            <Image
              src="/images/hero-house.png"
              alt="福津市周辺の戸建て住宅の外観"
              width={720}
              height={560}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-4 rounded-xl border border-border bg-background px-4 py-3 shadow-lg sm:left-6">
            <p className="text-xs text-muted-foreground">点検後にお渡し</p>
            <p className="text-sm font-bold text-foreground">写真付き報告書</p>
          </div>
        </div>
      </div>
    </section>
  )
}
