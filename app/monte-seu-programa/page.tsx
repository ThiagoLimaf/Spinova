import type { Metadata } from "next"
import MonteClient from "./monte-client"

export const metadata: Metadata = {
  title: "Monte seu programa",
  description: "Responda três perguntas e veja o programa da Spinova que combina com o momento da sua empresa.",
}

export default function Page() {
  return <MonteClient />
}
