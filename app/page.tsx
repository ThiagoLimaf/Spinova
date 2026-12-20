import Link from "next/link"
import { Btn, Card, Eyebrow, H2, Section } from "@/components/site/ui"
import { Symbol } from "@/components/site/logo"
import { ETAPAS, FRENTES } from "@/lib/site-content"
import MonteResumo from "@/components/site/monte-resumo"

export default function Home() {
  return (
    <>
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-5 pt-14 pb-16 md:px-10 md:pt-24 md:pb-24 lg:grid-cols-[1fr_420px]">
        <div>
          <Eyebrow>Instituto de Ciência e Tecnologia · Recife</Eyebrow>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.0] tracking-tight md:text-7xl">Da pesquisa ao resultado.</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white md:text-2xl">
            A Spinova desenha e conduz programas de inovação, do software ao investimento.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8A8F98] md:text-lg">
            Somos um Instituto de Ciência e Tecnologia em Recife. Trabalhamos com empresas que querem transformar uma ideia, uma pesquisa ou um processo em resultado medido.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn href="/diagnostico">Agendar diagnóstico</Btn>
            <Btn href="/monte-seu-programa" variant="ghost">Monte seu programa</Btn>
          </div>
        </div>
        <div className="hidden h-[380px] items-center justify-center rounded-3xl border border-[#2E3138] bg-[#1A1C21] lg:flex">
          <Symbol className="h-32 w-auto" color="#6F86FF" />
        </div>
      </div>

      <Section>
        <Eyebrow>Programas</Eyebrow>
        <div className="mt-4"><H2>Quatro frentes, um mesmo método</H2></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FRENTES.map((f) => (
            <Link key={f.slug} href={`/programas/${f.slug}`} className="group">
              <Card className="h-full transition-colors group-hover:border-[#6F86FF]">
                <Eyebrow>{f.num}</Eyebrow>
                <h3 className="text-2xl font-semibold">{f.nome}</h3>
                <p className="text-[15px] leading-relaxed text-[#8A8F98]">{f.resumo}</p>
                <span className="mt-auto pt-3 text-sm font-semibold">Ver programas →</span>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Monte seu programa</Eyebrow>
            <div className="mt-4"><H2>Monte seu programa.</H2></div>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#8A8F98]">
              Responda três perguntas. Mostramos o programa que mais combina com o momento da sua empresa.
            </p>
            <div className="mt-8"><Btn href="/monte-seu-programa">Começar</Btn></div>
          </div>
          <MonteResumo />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>Método</Eyebrow>
            <div className="mt-4"><H2>Um método, quatro etapas</H2></div>
            <p className="mt-4 text-base leading-relaxed text-[#8A8F98]">
              Descobrir, definir, desenvolver e entregar. Em cada etapa você vê e aprova as entregas antes de seguir.
            </p>
            <Link href="/metodo" className="mt-6 inline-block text-sm font-semibold">Ver o método completo →</Link>
          </div>
          <DuploDiamante />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Por que uma ICT</Eyebrow>
            <div className="mt-4"><H2>Por que trabalhar com uma ICT</H2></div>
          </div>
          <div>
            <p className="text-lg leading-relaxed">
              Uma ICT pode ser parceira formal em projetos de pesquisa e desenvolvimento da sua empresa. Explicamos, em linguagem simples, quando isso faz sentido.
            </p>
            <Link href="/por-que-uma-ict" className="mt-6 inline-block text-sm font-semibold">Entender quando faz sentido →</Link>
          </div>
        </div>
      </Section>

      <Section>
        <Eyebrow>Cases</Eyebrow>
        <div className="mt-4"><H2>Resultados que podemos mostrar</H2></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {["Software", "Inovação e IA", "Investimento"].map((t) => (
            <Card key={t}>
              <div className="h-40 rounded-xl border border-[#2E3138] bg-[#0B0C0E]" />
              <Eyebrow>{t}</Eyebrow>
              <h3 className="text-lg font-semibold">[Case autorizado a confirmar]</h3>
              <p className="text-sm text-[#8A8F98]">Desafio, o que fizemos e o resultado medido.</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl bg-[#3550E6] p-8 md:p-14">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Comece por um diagnóstico.</h2>
          <p className="mt-4 max-w-2xl text-lg">Uma conversa com a equipe para entender o problema e indicar o programa certo.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn href="/diagnostico" variant="light">Agendar diagnóstico</Btn>
          </div>
        </div>
      </Section>
    </>
  )
}

function DuploDiamante() {
  return (
    <svg viewBox="0 0 820 220" className="h-auto w-full" role="img" aria-label="Duplo Diamante: descobrir, definir, desenvolver e entregar">
      <g fill="none" stroke="#6F86FF" strokeWidth="2">
        <path d="M20 110 L205 22 L390 110 L205 198 Z" />
        <path d="M430 110 L615 22 L800 110 L615 198 Z" />
      </g>
      <g fill="#FFFFFF" fontSize="13" className="font-mono-s">
        {ETAPAS.map((e, i) => (
          <text key={e.n} x={[76, 244, 476, 652][i]} y="115">{e.t.toUpperCase()}</text>
        ))}
      </g>
    </svg>
  )
}
