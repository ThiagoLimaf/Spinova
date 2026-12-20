"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Lockup } from "./logo"

const NAV = [
  { href: "/programas", label: "Programas" },
  { href: "/metodo", label: "Método" },
  { href: "/por-que-uma-ict", label: "Por que uma ICT" },
  { href: "/cases", label: "Cases" },
  { href: "/sobre", label: "Sobre" },
]

export default function SiteHeader() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-[#2E3138] bg-[#0B0C0E]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 py-4 md:px-10">
        <Link href="/" aria-label="Spinova, página inicial" onClick={() => setOpen(false)}>
          <Lockup />
        </Link>
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={path?.startsWith(n.href) ? "text-white" : "text-[#8A8F98] hover:text-white"}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/diagnostico" className="hidden rounded-lg bg-[#3550E6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2C44CC] sm:inline-flex">
            Agendar diagnóstico
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2E3138] lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="flex flex-col gap-1">
              <span className="block h-0.5 w-5 bg-white" />
              <span className="block h-0.5 w-5 bg-white" />
              <span className="block h-0.5 w-5 bg-white" />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-[#2E3138] px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block py-3 text-base text-white">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/diagnostico" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-[#3550E6] py-3 text-center font-semibold text-white">
                Agendar diagnóstico
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
