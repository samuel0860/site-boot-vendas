import { Bot, Search, Link2, Shuffle, ShieldCheck, FilePenLine, Clock, MessageCircle, Wallet, Smartphone, Layers } from 'lucide-react'
import { useReveal } from '../lib/useReveal'

const RECURSOS = [
  { Icone: Search, t: 'Busca automática', d: 'Acha promoções na Shopee, Mercado Livre, Amazon e TikTok Shop sem você procurar.' },
  { Icone: Link2, t: 'Seu link de afiliado', d: 'Cada post sai com o seu link. A comissão das lojas é sua.' },
  { Icone: Shuffle, t: 'Produtos diversos', d: 'Evita repetir produtos parecidos, para o seu canal não ficar monótono.' },
  { Icone: ShieldCheck, t: 'Detector de desconto falso', d: 'Ajuda a não divulgar "promoção" que subiu o preço antes.' },
  { Icone: FilePenLine, t: 'Modelo de post editável', d: 'Mude a chamada, os emojis e o jeito de apresentar o preço.' },
  { Icone: Clock, t: 'Horários e ritmo', d: 'Defina quando e com que frequência o bot publica.' },
  { Icone: MessageCircle, t: 'WhatsApp com aquecimento', d: 'Envia para grupos do WhatsApp de forma gradual (planos Pro e Agência).' },
  { Icone: Wallet, t: 'Financeiro com comissões', d: 'Acompanhe as comissões no painel (planos Pro e Agência).' },
  { Icone: Bot, t: 'Bot de vendas com PIX', d: 'Venda seus próprios produtos pelo bot, com pagamento via PIX (Pro e Agência).' },
  { Icone: Layers, t: 'Painel no site', d: 'Configure tudo pelo navegador, sem instalar nada.' },
  { Icone: Smartphone, t: 'App Android e iOS', d: 'Acompanhe e ajuste o bot pelo celular.' },
]

export function Features() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id="recursos" className="on-azul grade relative overflow-hidden bg-azul px-5 py-20 text-white sm:py-28">
      <div className="blob -left-24 bottom-10 h-80 w-80 bg-rosa/25" style={{ ['--t' as string]: '20s' }} aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <h2 className="font-titulo text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-6xl">
          O que ele <span className="texto-arco-iris">faz por você</span>
        </h2>
        <div ref={ref} className="reveal mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RECURSOS.map(({ Icone, t, d }, i) => (
            <article key={t} className="tilt vidro rounded-3xl p-6">
              <span className="flutua mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-limao text-azul-noite" style={{ ['--dl' as string]: `${-(i % 5)}s`, ['--t' as string]: '6s' }}>
                <Icone size={24} aria-hidden="true" />
              </span>
              <h3 className="font-titulo text-lg font-bold">{t}</h3>
              <p className="mt-1.5 text-white/85">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
