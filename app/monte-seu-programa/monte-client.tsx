"use client"

import { useState } from "react"
import Link from "next/link"
import { Eyebrow } from "@/components/site/ui"
import { ESTAGIOS, FORMATOS, FRENTES } from "@/lib/site-content"

const ESTAGIO_TXT: Record<string, string> = {
  Ideia: "Para quem ainda está validando a ideia e quer investir com segurança.",
  Crescimento: "Para empresas em crescimento que precisam de estrutura para acompanhar o ritmo.",
  Estabelecida: "Para empresas estabelecidas que querem resultado sem desperdiçar investimento.",
  Grupo: "Para grupos que precisam de um plano comum para várias empresas.",
}

export default function MonteClient() {
  const [frente, setFrente] = useState(1)
  const [estagio, setEstagio] = useState(2)
  const [formato, setFormato] = useState(0)
  const f = FRENTES[frente]
  const fmt = FORMATOS[formato]
  const prog = f.programas.find((p) => p.formato === fmt)
  const titulo = prog ? prog.t : `${fmt} de ${f.nome}`
  const desc = prog ? prog.d : "Desenhamos o programa com você a partir do diagnóstico."

  const grupo = (n: number, t: string, opts: string[], sel: number, set: (i: number) => void) => (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-4 flex items-baseline gap-3">
        <span className="font-mono-s text-sm text-[#6F86FF]">{n}/3</span>
        <span className="text-xl font-semibold md:text-2xl">{t}</span>
      </legend>
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
        {opts.map((o, i) => (
          <button
            key={o}
            type="button"
            aria-pressed={i === sel}
            onClick={() => set(i)}
            className={`rounded-xl px-4 py-4 text-left text-[15px] font-medium transition-colors ${
              i === sel ? "border border-[#3550E6] bg-[#3550E6] text-white" : "border border-[#2E3138] text-[#8A8F98] hover:border-[#8A8F98] hover:text-white"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pt-14 pb-20 md:px-10 md:pt-20">
      <Eyebrow>Monte seu programa</Eyebrow>
      <h1 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-tight md:text-6xl">Monte seu programa.</h1>
      <p className="mt-5 max-w-2xl text-lg text-[#8A8F98]">Responda três perguntas. Mostramos o programa que mais combina com o momento da sua empresa.</p>
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_420px]">
        <div className="flex flex-col gap-10">
          {grupo(1, "Qual frente?", FRENTES.map((x) => x.nome), frente, setFrente)}
          {grupo(2, "Em que estágio está a empresa?", ESTAGIOS, estagio, setEstagio)}
          {grupo(3, "Que formato faz sentido agora?", FORMATOS, formato, setFormato)}
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-[#3550E6] bg-[#1A1C21] p-7 lg:sticky lg:top-24" aria-live="polite">
          <Eyebrow>Programa indicado</Eyebrow>
          <h2 className="text-3xl font-semibold">{titulo}</h2>
          <p className="text-base leading-relaxed">{desc}</p>
          <p className="text-sm leading-relaxed text-[#8A8F98]">{ESTAGIO_TXT[ESTAGIOS[estagio]]}</p>
          <div className="flex flex-col gap-1 border-t border-[#2E3138] pt-4 text-sm text-[#8A8F98]">
            <span>Frente: {f.nome}</span>
            <span>Duração e investimento: definidos no diagnóstico</span>
          </div>
          <Link
            href={`/diagnostico?frente=${f.slug}&programa=${encodeURIComponent(titulo)}`}
            className="inline-flex items-center justify-center rounded-lg bg-[#3550E6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2C44CC]"
          >
            Pedir este programa
          </Link>
          <Link href={`/programas/${f.slug}`} className="text-center text-sm text-[#8A8F98] hover:text-white">
            Ver a frente {f.nome}
          </Link>
        </div>
      </div>
    </div>
  )
}
