import type { Metadata } from "next"
import { Card, Eyebrow } from "@/components/site/ui"
import { CONTATO } from "@/lib/site-content"
import DiagnosticoForm from "./form"

export const metadata: Metadata = { title: "Agendar diagnóstico", description: "Agende uma conversa com a equipe da Spinova para entender o problema e indicar o programa certo." }

const DEPOIS = [
  "Respondemos o seu pedido por e-mail.",
  "Marcamos a conversa no melhor horário para você.",
  "Enviamos um resumo e, se fizer sentido, uma proposta.",
]

export default async function Diagnostico({ searchParams }: { searchParams: Promise<{ frente?: string; programa?: string }> }) {
  const sp = await searchParams
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pt-14 pb-20 md:px-10 md:pt-20">
      <Eyebrow>Diagnóstico</Eyebrow>
      <h1 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-tight md:text-6xl">Agende um diagnóstico.</h1>
      <p className="mt-5 max-w-3xl text-lg text-[#8A8F98]">
        Uma conversa com a equipe da Spinova. Você sai com uma leitura do problema e o programa indicado.
      </p>
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_380px]">
        <DiagnosticoForm frente={sp?.frente} programa={sp?.programa} />
        <div className="flex flex-col gap-6">
          <Card className="p-7">
            <Eyebrow>O que acontece depois</Eyebrow>
            <ol className="flex flex-col gap-4">
              {DEPOIS.map((d, i) => (
                <li key={d} className="flex gap-4 text-[15px] leading-relaxed">
                  <span className="font-mono-s text-sm text-[#6F86FF]">0{i + 1}</span>
                  {d}
                </li>
              ))}
            </ol>
          </Card>
          <Card className="p-7">
            <Eyebrow>Prefere falar direto?</Eyebrow>
            <a href={`mailto:${CONTATO.email}`} className="text-base font-medium hover:underline">{CONTATO.email}</a>
            <p className="text-base font-medium">{CONTATO.whatsapp}</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
