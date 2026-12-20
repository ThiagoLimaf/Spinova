import { Card } from "./ui"

const Q = [
  { q: "Qual frente?", o: ["Software", "Inovação e IA", "Investimento", "Educação Executiva"], s: 1 },
  { q: "Em que estágio está a empresa?", o: ["Ideia", "Crescimento", "Estabelecida", "Grupo"], s: 2 },
  { q: "Que formato faz sentido agora?", o: ["Diagnóstico", "Projeto", "Contínuo", "Turma"], s: 0 },
]

export default function MonteResumo() {
  return (
    <Card className="gap-5 p-7" >
      {Q.map((x) => (
        <div key={x.q} className="flex flex-col gap-2.5">
          <p className="text-sm text-[#8A8F98]">{x.q}</p>
          <div className="flex flex-wrap gap-2">
            {x.o.map((o, i) => (
              <span key={o} className={`rounded-full px-3.5 py-2 text-[13px] ${i === x.s ? "bg-[#3550E6] text-white" : "border border-[#2E3138] text-[#8A8F98]"}`}>
                {o}
              </span>
            ))}
          </div>
        </div>
      ))}
    </Card>
  )
}
