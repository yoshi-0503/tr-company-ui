import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Concerns } from "@/components/concerns"
import { Services } from "@/components/services"
import { Reasons } from "@/components/reasons"
import { Process } from "@/components/process"
import { Assurance } from "@/components/assurance"
import { Faq } from "@/components/faq"
import { FinalCta } from "@/components/final-cta"
import { SiteFooter } from "@/components/site-footer"
import { FloatingCta } from "@/components/floating-cta"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pb-20 sm:pb-0">
        <Hero />
        <Concerns />
        <Services />
        <Reasons />
        <Process />
        <Assurance />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <FloatingCta />
    </div>
  )
}
