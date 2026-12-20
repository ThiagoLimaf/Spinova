import Link from "next/link"
import type { Metadata } from "next"
import { Card, Eyebrow, PageHero, Section, Btn } from "@/components/site/ui"
import { FRENTES } from "@/lib/site-content"

export const metadata: Metadata = {
  title: "Programas",
  description: "Software, Inovação e IA, Investimento e Educação Executiva: as quatro frentes da Spinova.",
}

export default function Programas() {
  return (
    <>
      <PageHero eyebrow="Programas" title="Quatro frentes, um mesmo método." sub="Escolha a frente que mais se parece com o seu desafio. Todas seguem o mesmo método e começam por um diagnóstico.">
        <Btn href="/monte-seu-programa">Monte seu programa</Btn>
      </PageHero>
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {FRENTES.map((f) => (
            <Link key={f.slug} href={`/programas/${f.slug}`} className="group">
              <Card className="h-full p-8 transition-colors group-hover:border-[#6F86FF]">
                <Eyebrow>{f.num}</Eyebrow>
                <h2 className="text-3xl font-semibold">{f.nome}</h2>
                <p className="text-base leading-relaxed text-[#8A8F98]">{f.resumo}</p>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm">
                  {f.programas.map((p) => (
                    <li key={p.t}>· {p.t}</li>
                  ))}
                </ul>
                <span className="mt-auto pt-4 text-sm font-semibold">Ver a frente →</span>
              </Card>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
