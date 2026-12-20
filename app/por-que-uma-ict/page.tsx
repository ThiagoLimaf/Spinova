import type { Metadata } from "next"
import { Btn, Card, Eyebrow, PageHero, Section } from "@/components/site/ui"

export const metadata: Metadata = { title: "Por que uma ICT", description: "O que é uma ICT e quando faz sentido trabalhar com uma em projetos de pesquisa e desenvolvimento." }

const FAQ = [
  { q: "O que é uma ICT?", a: "ICT é a sigla de Instituição Científica, Tecnológica e de Inovação, definida pela Lei de Inovação (Lei nº 10.973/2004). Uma ICT tem como missão pesquisa básica ou aplicada e o desenvolvimento de novos produtos, serviços ou processos." },
  { q: "Existe incentivo fiscal para P&D?", a: "A Lei do Bem (Lei nº 11.196/2005) prevê incentivos para empresas que investem em pesquisa e desenvolvimento, em geral as que apuram o imposto pelo lucro real. Cada caso precisa ser avaliado com o seu contador ou jurídico." },
  { q: "Para quem faz sentido?", a: "Para empresas que já investem, ou querem investir, em pesquisa e desenvolvimento e precisam de método e de uma parceira técnica para conduzir os projetos." },
  { q: "Como começa?", a: "Por um diagnóstico. Entendemos o projeto e indicamos se e como a parceria com uma ICT se aplica." },
]

export default function ICT() {
  return (
    <>
      <PageHero eyebrow="Por que uma ICT" title="Por que trabalhar com uma ICT." sub="Uma ICT pode ser parceira formal em projetos de pesquisa e desenvolvimento da sua empresa. Explicamos, em linguagem simples, quando isso faz sentido.">
        <Btn href="/diagnostico">Agendar diagnóstico</Btn>
      </PageHero>
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {FAQ.map((f) => (
            <Card key={f.q} className="p-7">
              <h2 className="text-xl font-semibold">{f.q}</h2>
              <p className="text-[15px] leading-relaxed text-[#C9CED8]">{f.a}</p>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-sm text-[#8A8F98]">Conteúdo informativo, sem valor de orientação jurídica ou contábil.</p>
      </Section>
    </>
  )
}
