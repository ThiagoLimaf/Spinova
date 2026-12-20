export function Symbol({ className = "h-7 w-auto", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 180 110" className={className} role="img" aria-label="Símbolo da Spinova">
      <rect x="9" y="9" width="162" height="92" rx="28" fill="none" stroke={color} strokeWidth="18" />
      <path d="M9 55 H96 A22 22 0 0 1 118 77 V101" fill="none" stroke={color} strokeWidth="18" />
    </svg>
  )
}

export function Lockup({ size = "md" }: { size?: "sm" | "md" }) {
  const h = size === "sm" ? "h-5" : "h-6"
  const t = size === "sm" ? "text-lg" : "text-xl"
  return (
    <span className="inline-flex items-center gap-2.5 text-white">
      <Symbol className={`${h} w-auto`} />
      <span className={`font-brand ${t} font-medium tracking-wide leading-none`}>spinova</span>
    </span>
  )
}
