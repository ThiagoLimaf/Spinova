import Link from "next/link"
import type React from "react"

export function Btn({ href, children, variant = "primary", className = "" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" | "light"; className?: string }) {
  const v =
    variant === "primary"
      ? "bg-[#3550E6] text-white hover:bg-[#2C44CC]"
      : variant === "light"
        ? "bg-white text-[#0B0C0E] hover:bg-[#E6E8EE]"
        : "border border-[#2E3138] text-white hover:border-[#8A8F98]"
  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${v} ${className}`}>
      {children}
    </Link>
  )
}

export function Eyebrow({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return <p className={`font-mono-s text-xs tracking-[0.08em] uppercase ${muted ? "text-[#8A8F98]" : "text-[#6F86FF]"}`}>{children}</p>
}

export function Section({ children, className = "", border = true }: { children: React.ReactNode; className?: string; border?: boolean }) {
  return (
    <section className={`${border ? "border-t border-[#2E3138]" : ""} ${className}`}>
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">{children}</div>
    </section>
  )
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">{children}</h2>
}

export function Card({ children, className = "", highlight = false }: { children: React.ReactNode; className?: string; highlight?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 rounded-2xl border bg-[#1A1C21] p-6 ${highlight ? "border-[#3550E6]" : "border-[#2E3138]"} ${className}`}>
      {children}
    </div>
  )
}

export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: string; sub: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pt-14 pb-12 md:px-10 md:pt-20 md:pb-16">
      <Eyebrow muted>{eyebrow}</Eyebrow>
      <h1 className="mt-5 max-w-4xl text-4xl md:text-6xl font-semibold tracking-tight leading-[1.04]">{title}</h1>
      <p className="mt-6 max-w-3xl text-lg md:text-xl leading-relaxed text-[#C9CED8]">{sub}</p>
      {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
    </div>
  )
}
