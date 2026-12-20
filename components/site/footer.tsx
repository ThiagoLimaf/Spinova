import Link from "next/link"
import { Lockup } from "./logo"
import { CONTATO, FRENTES } from "@/lib/site-content"

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#2E3138]">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 py-14 text-sm text-[#8A8F98] md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-10">
        <div className="flex flex-col gap-3">
          <Lockup size="sm" />
          <p>Da pesquisa ao resultado.</p>
          <p>
            CNPJ {CONTATO.cnpj} · Recife, PE
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-white">Programas</p>
          {FRENTES.map((f) => (
            <Link key={f.slug} href={`/programas/${f.slug}`} className="hover:text-white">
              {f.nome}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-white">Spinova</p>
          <Link href="/metodo" className="hover:text-white">Método</Link>
          <Link href="/por-que-uma-ict" className="hover:text-white">Por que uma ICT</Link>
          <Link href="/cases" className="hover:text-white">Cases</Link>
          <Link href="/rede" className="hover:text-white">Rede</Link>
          <Link href="/sobre" className="hover:text-white">Sobre</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-white">Contato</p>
          <a href={`mailto:${CONTATO.email}`} className="hover:text-white">{CONTATO.email}</a>
          <span>{CONTATO.whatsapp}</span>
          <a href={CONTATO.linkedin} className="hover:text-white" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <Link href="/privacidade" className="hover:text-white">Política de privacidade</Link>
        </div>
      </div>
    </footer>
  )
}
