import type { Metadata, Viewport } from "next"
import { Noto_Sans_JP } from "next/font/google"
import "./globals.css"

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-jp",
  display: "swap",
})

export const metadata: Metadata = {
  title: "福津市周辺の住まいの無料外観点検 | TRカンパニー",
  description:
    "福津市・宗像市・古賀市・新宮町を中心に、屋根・外壁・雨樋など普段見えにくい場所を写真付きでわかりやすくご報告。台風後の不安や訪問業者への不安も、LINEで気軽にご相談いただけます。点検だけのご相談も歓迎です。",
  generator: "v0.dev",
}

export const viewport: Viewport = {
  themeColor: "#1c8e96",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
