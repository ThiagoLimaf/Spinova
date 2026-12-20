import type { Metadata } from "next"
import { Btn, PageHero, Section } from "@/components/site/ui"

export const metadata: Metadata = { title: "Rede", description: "Parceiros e empresas que fazem parte da rede da Spinova." }

const REDE = ["Arkadium", "Chez", "Databizz", "Enviou", "FCA", "FindUP", "Hering", "Liga Ventures", "MeuDimDim", "Mr.Cat", "NPMP", "Navega", "PTI", "Shopping Recife", "acqio", "Creative Pack", "Elcoma", "iDEXO", "Nickelpay", "Safetec"]

export default function Rede() {
  return (
    <>
      <PageHero eyebrow="Rede" title="Uma rede para executar." sub="Parceiros, clientes e instituições com quem a Spinova já trabalhou. Logos são publicados com autorização.">
        <Btn href="/diagnostico">Agendar diagnóstico</Btn>
      </PageHero>
      <Section>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {REDE.map((n) => (
            <li key={n} className="flex h-20 items-center justify-center rounded-xl border border-[#2E3138] bg-[#1A1C21] px-3 text-center text-sm font-medium text-[#C9CED8]">
              {n}
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
