"use client"

import Link from "next/link"
import { useState } from "react"
import { CONTATO, FRENTES } from "@/lib/site-content"

const inputCls =
  "w-full rounded-xl border border-[#2E3138] bg-[#1A1C21] px-4 py-3.5 text-[15px] text-white placeholder:text-[#8A8F98] focus:border-[#6F86FF] focus:outline-none"

// Versão de teste: o pedido abre o e-mail da pessoa, endereçado à Spinova.
// O destino definitivo do formulário ainda será definido.
export default function DiagnosticoForm({ frente, programa }: { frente?: string; programa?: string }) {
  const inicial = FRENTES.find((f) => f.slug === frente)?.nome ?? ""
  const [erro, setErro] = useState("")

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    if (!d.get("aceite")) {
      setErro("Para enviar, marque que leu a Política de Privacidade.")
      return
    }
    setErro("")
    const corpo = [
      `Nome: ${d.get("nome")}`,
      `E-mail: ${d.get("email")}`,
      `Empresa: ${d.get("empresa")}`,
      `Frente: ${d.get("frente") || "não informada"}`,
      programa ? `Programa: ${programa}` : "",
      "",
      `${d.get("mensagem")}`,
    ]
      .filter((l) => l !== "")
      .join("\n")
    window.location.href = `mailto:${CONTATO.email}?subject=${encodeURIComponent("Pedido de diagnóstico")}&body=${encodeURIComponent(corpo)}`
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-5 rounded-2xl border border-[#2E3138] bg-[#121418] p-6 md:p-9">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Nome
          <input name="nome" required autoComplete="name" className={inputCls} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          E-mail de trabalho
          <input name="email" type="email" required autoComplete="email" className={inputCls} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Empresa
          <input name="empresa" required autoComplete="organization" className={inputCls} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Frente de interesse
          <select name="frente" defaultValue={inicial} className={inputCls}>
            <option value="">Selecione</option>
            {FRENTES.map((f) => (
              <option key={f.slug} value={f.nome}>{f.nome}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm font-medium">
        O que você quer resolver?
        <textarea name="mensagem" rows={5} required className={inputCls} />
      </label>
      <label className="flex items-start gap-3 text-sm text-[#C9CED8]">
        <input type="checkbox" name="aceite" className="mt-0.5 h-4 w-4 accent-[#3550E6]" />
        <span>
          Li e aceito a <Link href="/privacidade" className="underline">Política de Privacidade</Link>.
        </span>
      </label>
      {erro ? <p role="alert" className="text-sm text-[#FF8A80]">{erro}</p> : null}
      <div>
        <button type="submit" className="inline-flex items-center justify-center rounded-lg bg-[#3550E6] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#2C44CC]">
          Enviar pedido
        </button>
      </div>
    </form>
  )
}
