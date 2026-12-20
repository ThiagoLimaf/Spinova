import type { Metadata } from "next"
import { Btn, Card, Eyebrow, PageHero, Section } from "@/components/site/ui"
import { CONTATO } from "@/lib/site-content"

export const metadata: Metadata = { title: "Sobre", description: "Quem é a Spinova, Instituto de Ciência e Tecnologia em Recife." }

export default function Sobre() {
  return (
    <>
      <PageHero eyebrow="Sobre" title="Quem é a Spinova." sub="Somos um Instituto de Ciência e Tecnologia em Recife. Desenhamos e conduzimos programas de inovação, do software ao investimento, com um método que leva da pesquisa ao resultado.">
        <Btn href="/diagnostico">Falar com a equipe</Btn>
      </PageHero>
      <Section>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <Eyebrow>Diretoria</Eyebrow>
            <p className="text-[15px] text-[#C9CED8]">[Nomes e cargos a confirmar]</p>
          </Card>
          <Card>
            <Eyebrow>Dados da instituição</Eyebrow>
            <p className="text-[15px] text-[#C9CED8]">CNPJ {CONTATO.cnpj}</p>
            <p className="text-[15px] text-[#C9CED8]">Recife, PE</p>
            <p className="text-[15px] text-[#C9CED8]">[Credenciamentos a confirmar]</p>
          </Card>
          <Card>
            <Eyebrow>Contato</Eyebrow>
            <a href={`mailto:${CONTATO.email}`} className="text-[15px] hover:underline">{CONTATO.email}</a>
            <p className="text-[15px] text-[#C9CED8]">{CONTATO.whatsapp}</p>
          </Card>
        </div>
      </Section>
    </>
  )
}
