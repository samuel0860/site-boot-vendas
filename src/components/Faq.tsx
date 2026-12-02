import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { track } from '../lib/analytics'
import { useReveal } from '../lib/useReveal'

export const PERGUNTAS = [
  { q: 'Preciso de cartão para o plano grátis?', a: 'Não. O plano Grátis não pede cartão de crédito. Você cria a conta e testa com 1 bot no Telegram e até 3 posts por dia.' },
  { q: 'Funciona no WhatsApp?', a: 'Sim, nos planos Pro e Agência. O envio para grupos do WhatsApp é gradual (aquecimento), para tratar bem o seu número. O plano Grátis é só no Telegram.' },
  { q: 'Preciso ser afiliado das lojas?', a: 'Para ganhar comissão, sim: o bot usa o seu link de afiliado, então você precisa ter o cadastro de afiliado na loja. O Achadinho Pro não é afiliado nem parceiro das lojas e não promete ganhos.' },
  { q: 'Posso cancelar quando quiser?', a: 'Pode. O pagamento é mensal e o cancelamento é feito pelo painel e pela Kiwify, sem multa.' },
  { q: 'O que acontece se o meu plano vencer?', a: 'Depois de uma pequena carência, a sua conta volta ao plano Grátis. Você não perde a conta nem as suas configurações.' },
  { q: 'Os meus dados ficam seguros?', a: 'Tratamos os dados conforme a LGPD. Leia os Termos e a Política de Privacidade no painel antes de criar a conta.' },
  { q: 'Tem app?', a: 'O painel funciona no navegador e também existe app para Android e iOS para você acompanhar e ajustar o bot pelo celular.' },
]

export function Faq() {
  const [aberta, setAberta] = useState<number | null>(null)
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id="perguntas" className="bg-white px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-titulo text-4xl font-extrabold uppercase leading-none tracking-tight text-azul sm:text-6xl">Perguntas frequentes</h2>
        <div ref={ref} className="reveal mt-12 space-y-3">
          {PERGUNTAS.map((p, i) => {
            const open = aberta === i
            return (
              <div key={p.q} className={`rounded-3xl transition-colors ${open ? 'bg-azul text-white' : 'bg-azul-suave text-azul-escuro'}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={open}
                    aria-controls={`faq-painel-${i}`}
                    className="flex w-full items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left font-titulo text-lg font-bold"
                    onClick={() => { setAberta(open ? null : i); if (!open) track('faq_open', { pergunta: i + 1 }) }}
                  >
                    {p.q}
                    <ChevronDown aria-hidden="true" className={`shrink-0 transition-transform ${open ? 'rotate-180 text-limao' : ''}`} />
                  </button>
                </h3>
                <div id={`faq-painel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!open} className="px-6 pb-6 leading-relaxed">{p.a}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
