import { NextResponse } from "next/server"

// Recebe o formulário "Vamos conversar" e envia por e-mail à diretoria.
// Precisa de RESEND_API_KEY nas variáveis de ambiente da Vercel.
// CONTACT_TO (padrão thiago@spinova.org.br) e CONTACT_FROM são opcionais.

const TO = process.env.CONTACT_TO || "thiago@spinova.org.br"
const FROM = process.env.CONTACT_FROM || "Site Spinova <onboarding@resend.dev>"
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

const clean = (v: unknown, max: number) =>
  String(v ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, max)

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  // Campo escondido: robôs preenchem, pessoas não.
  if (clean(body.site, 200)) return NextResponse.json({ ok: true })

  const nome = clean(body.nome, 120)
  const email = clean(body.email, 200)
  const empresa = clean(body.empresa, 160)
  const mensagem = String(body.mensagem ?? "").replace(/\r\n?/g, "\n").trim().slice(0, 2000)
  const origem = clean(body.origem, 300)
  if (!nome || !empresa || !mensagem || !EMAIL.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 422 })
  }

  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error("contato: RESEND_API_KEY não configurada")
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 })
  }

  const text = [
    "Novo pedido de conversa pelo site da Spinova.",
    "",
    `Nome: ${nome}`,
    `E-mail: ${email}`,
    `Empresa: ${empresa}`,
    "",
    "O que deseja:",
    mensagem,
    "",
    `Enviado de: ${origem || "site"}`,
    `Data: ${new Date().toLocaleString("pt-BR", { timeZone: "America/Recife" })}`,
  ].join("\n")

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `Pedido de conversa: ${nome} (${empresa})`,
        text,
      }),
    })
    if (!r.ok) {
      console.error("contato: falha no envio", r.status, await r.text())
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error("contato: erro", e)
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 })
  }
}
