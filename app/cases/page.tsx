import type { Metadata } from "next"
import { Btn, Card, Eyebrow, PageHero, Section } from "@/components/site/ui"
import { FRENTES } from "@/lib/site-content"

export const metadata: Metadata = { title: "Cases", description: "Resultados de projetos da Spinova, publicados com autorização dos clientes." }

export default function Cases() {
  return (
    <>
      <PageHero eyebrow="Cases" title="Resultados que podemos mostrar." sub="Publicamos apenas casos autorizados pelos clientes, com o desafio, o que fizemos e o resultado medido.">
        <Btn href="/diagnostico">Agendar diagnóstico</Btn>
      </PageHero>
      <Section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FRENTES.slice(0, 3).map((f) => (
            <Card key={f.slug}>
              <div className="h-44 rounded-xl border border-[#2E3138] bg-[#0B0C0E]" />
              <Eyebrow>{f.nome}</Eyebrow>
              <h2 className="text-xl font-semibold">[Case autorizado a confirmar]</h2>
              <p className="text-sm text-[#8A8F98]">Desafio, o que fizemos e o resultado medido, com a fonte.</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
