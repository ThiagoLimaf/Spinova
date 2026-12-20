import type { Metadata } from "next"
import { Btn, Card, Eyebrow, PageHero, Section } from "@/components/site/ui"
import { ETAPAS } from "@/lib/site-content"

export const metadata: Metadata = { title: "Método", description: "Descobrir, definir, desenvolver e entregar: o método da Spinova em quatro etapas." }

export default function Metodo() {
  return (
    <>
      <PageHero eyebrow="Método" title="Um método, quatro etapas." sub="Abrimos o problema antes de fechar a solução. Em cada etapa você vê e aprova as entregas antes de seguir.">
        <Btn href="/diagnostico">Agendar diagnóstico</Btn>
      </PageHero>
      <Section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {ETAPAS.map((e) => (
            <Card key={e.n} className="p-7">
              <Eyebrow>{e.n}</Eyebrow>
              <h2 className="text-2xl font-semibold">{e.t}</h2>
              <p className="text-[15px] leading-relaxed text-[#8A8F98]">{e.d}</p>
              <ul className="mt-2 flex flex-col gap-2 border-t border-[#2E3138] pt-4 text-sm">
                {e.e.map((x) => (
                  <li key={x} className="flex gap-2"><span className="text-[#6F86FF]">✓</span>{x}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
