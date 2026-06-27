import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    q: "点検は本当に無料ですか？",
    a: "はい、無料で対応しています。修繕や清掃が必要な場合は、内容をご説明したうえで別途お見積りします。",
  },
  {
    q: "点検だけでもお願いできますか？",
    a: "はい、点検だけでも大丈夫です。無理な営業は行いません。",
  },
  {
    q: "火災保険は必ず使えますか？",
    a: "保険の対象となるかは、ご加入中の契約内容、損害原因、保険会社の判断によります。当社では、被害箇所の写真撮影や報告資料の整理をサポートします。",
  },
  {
    q: "ドローンで点検できますか？",
    a: "状況に応じてドローンを活用した確認にも対応しています。現地の環境や安全面を確認したうえで判断します。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "福津市・宗像市・古賀市・新宮町を中心に、福岡県内もご相談可能です。",
  },
  {
    q: "相談はLINEでもできますか？",
    a: "はい、LINEからお気軽にご相談いただけます。気になる箇所の写真を送っていただくことも可能です。",
  },
]

export function Faq() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">よくある質問</h2>
          <p className="mt-3 text-pretty text-sm text-muted-foreground sm:text-base">
            ご相談前に気になる点を確認できます。
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {faqs.map(({ q, a }, i) => (
            <AccordionItem
              key={q}
              value={`item-${i}`}
              className="overflow-hidden rounded-xl border border-border bg-background px-5 shadow-sm"
            >
              <AccordionTrigger className="py-4 text-left text-[15px] font-bold text-foreground hover:no-underline sm:text-base">
                <span className="flex items-start gap-2">
                  <span className="text-primary">Q</span>
                  <span className="text-pretty">{q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <p className="flex items-start gap-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  <span className="font-bold text-soft-green">A</span>
                  <span>{a}</span>
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
