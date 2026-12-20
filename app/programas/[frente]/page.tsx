import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Btn, Card, Eyebrow, H2, PageHero, Section } from "@/components/site/ui"
import { ETAPAS, FRENTES } from "@/lib/site-content"

export function generateStaticParams() {
  return FRENTES.map((f) => ({ frente: f.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ frente: string }> }): Promise<Metadata> {
  const { frente } = await params
  const f = FRENTES.find((x) => x.slug === frente)
  return f ? { title: f.nome, description: f.sub } : {}
}

export default async function FrentePage({ params }: { params: Promise<{ frente: string }> }) {
  const { frente } = await params
  const f = FRENTES.find((x) => x.slug === frente)
  if (!f) notFound()
  return (
    <>
      <PageHero eyebrow={`Programas / ${f.nome}`} title={f.h1} sub={f.sub}>
        <Btn href="/diagnostico">Agendar diagnóstico</Btn>
        <Btn href="#programas" variant="ghost">Ver programas</Btn>
      </PageHero>

      <Section>
        <Eyebrow>Para quem é</Eyebrow>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {f.para.map((p) => (
            <Card key={p.t}>
              <h3 className="text-xl font-semibold">{p.t}</h3>
              <p className="text-[15px] leading-relaxed text-[#8A8F98]">{p.d}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div id="programas" className="scroll-mt-24">
          <Eyebrow>Programas</Eyebrow>
          <div className="mt-4"><H2>Escolha por onde começar</H2></div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {f.programas.map((p, i) => (
            <Card key={p.t} highlight={i === 0}>
              <span className="self-start rounded-full border border-[#2E3138] px-2.5 py-1 font-mono-s text-[11px] uppercase text-[#6F86FF]">{p.formato}</span>
              <h3 className="text-2xl font-semibold">{p.t}</h3>
              <p className="text-[15px] leading-relaxed text-[#8A8F98]">{p.d}</p>
              <div className="mt-auto pt-3">
                <Btn href={`/diagnostico?frente=${f.slug}`} variant={i === 0 ? "primary" : "ghost"}>Pedir proposta</Btn>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>Como funciona</Eyebrow>
        <div className="mt-8 grid gap-6 border-t-2 border-[#3550E6] pt-6 md:grid-cols-4">
          {ETAPAS.map((e) => (
            <div key={e.n}>
              <p className="font-mono-s text-xs text-[#6F86FF]">{e.n}</p>
              <h3 className="mt-2 text-xl font-semibold">{e.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8A8F98]">{e.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>Perguntas frequentes</Eyebrow>
        <div className="mt-6 flex flex-col">
          {f.faq.map((q) => (
            <div key={q.q} className="grid gap-3 border-b border-[#2E3138] py-6 md:grid-cols-2 md:gap-8">
              <h3 className="text-lg font-semibold">{q.q}</h3>
              <p className="text-base leading-relaxed text-[#8A8F98]">{q.a}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#3550E6] p-8 md:flex-row md:items-center md:p-12">
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">Comece por um diagnóstico.</h2>
          <Btn href="/diagnostico" variant="light">Agendar diagnóstico</Btn>
        </div>
      </Section>
    </>
  )
}
