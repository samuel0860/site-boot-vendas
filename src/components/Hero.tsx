import { useRef, type CSSProperties } from 'react'
import { CookingPot, Wind } from 'lucide-react'
import { Button } from './Button'
import { PostCard, type Oferta } from './PostCard'
import { TelegramMsg } from './TelegramMsg'
import { Faiscas, SetaRabisco, Estrela } from './Scribbles'
import { useLinks } from '../lib/useLinks'
import { track } from '../lib/analytics'
import { PLANS, formatPrice } from '../config/plans'

const OFERTA: Oferta = {
  loja: 'Mercado Livre',
  produto: 'Air Fryer 5L Digital',
  descricao: 'Fritadeira sem óleo com 5 litros e painel digital touch.',
  de: 'R$ 599,00', por: 'R$ 329,90', pix: 'R$ 329,90', parcela: 'R$ 329,90 em 10x de R$ 32,99',
  off: '45%', link: 'meli.la/exemplo', Icone: CookingPot,
}
export const OFERTA_2: Oferta = {
  loja: 'Amazon',
  produto: 'Secador Profissional 2000W',
  descricao: 'Tecnologia iônica e jato de ar frio.',
  de: 'R$ 259,90', por: 'R$ 149,90', pix: 'R$ 149,90', parcela: 'R$ 149,90 em 10x de R$ 14,99',
  off: '42%', link: 'amzn.to/exemplo', Icone: Wind,
}

function Letras({ texto }: { texto: string }) {
  return (
    <span aria-hidden="true">
      {texto.split('').map((c, i) => (
        <span key={i} className="letra-onda" style={{ ['--i' as string]: i } as CSSProperties}>{c === ' ' ? ' ' : c}</span>
      ))}
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const links = useLinks()

  function mover(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.setProperty('--ox', String((x - 0.5) * 2))
    el.style.setProperty('--oy', String((y - 0.5) * 2))
  }

  const par = (k: number): CSSProperties => ({ transform: `translate(calc(var(--ox,0) * ${k}px), calc(var(--oy,0) * ${k}px))`, transition: 'transform .3s ease-out' })

  return (
    <section ref={ref} onMouseMove={mover} className="on-azul grade-glow relative isolate overflow-hidden bg-azul px-5 pb-24 pt-32 text-white sm:pt-36 lg:pb-32">
      {/* bolhas que derretem no fundo */}
      <div className="blob -left-24 top-24 h-80 w-80 bg-limao/25" style={{ ['--t' as string]: '18s' }} aria-hidden="true" />
      <div className="blob -right-20 top-1/3 h-96 w-96 bg-rosa/30" style={{ ['--t' as string]: '22s' }} aria-hidden="true" />
      <div className="blob bottom-0 left-1/3 h-72 w-72 bg-white/10" style={{ ['--t' as string]: '15s' }} aria-hidden="true" />
      <Estrela className="flutua absolute left-[6%] top-40 h-10 w-10" />
      <Estrela cor="#FF4FB6" className="flutua absolute right-[8%] top-32 h-7 w-7" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
        <div className="min-w-0 [container-type:inline-size]">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/50 px-4 py-1.5 text-sm font-semibold">
          <span className="pulsa h-2.5 w-2.5 rounded-full bg-limao" /> Plano grátis para testar. Sem cartão.
        </p>

        <h1 className="font-titulo whitespace-nowrap text-[min(9.3cqw,6.6rem)] font-extrabold uppercase leading-[.92] tracking-tight mb-7">
          <span className="sr-only">Seu canal de ofertas posta sozinho, 24 horas por dia</span>
          <span aria-hidden="true" className="block">Seu canal</span>
          <span aria-hidden="true" className="block">de ofertas</span>
          <span aria-hidden="true" className="block text-limao"><Letras texto="posta sozinho" /></span>
        </h1>

          <div className="max-w-xl">
            <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
              O Achadinho Pro acha promoções na Shopee, Mercado Livre, Amazon e TikTok Shop, coloca o <strong>seu link de afiliado</strong> e publica
              sozinho no Telegram e no WhatsApp. Você só confere o painel.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button tamanho="lg" href={links.signup()} onClick={() => track('cta_gratis_click', { secao: 'hero' })}>Começar grátis</Button>
              <a href="#como-funciona" className="font-semibold underline decoration-limao decoration-4 underline-offset-8 hover:text-limao">Ver como funciona</a>
            </div>
        <nav aria-label="Resumo dos planos" className="mt-8 flex flex-wrap items-center gap-3">
          {PLANS.map((p) => (
            <a
              key={p.key}
              href="#planos"
              className={`rounded-full px-5 py-2.5 font-titulo text-sm font-bold transition hover:-translate-y-0.5 ${p.highlight ? 'bg-limao text-azul-noite' : 'vidro text-white hover:bg-white hover:text-azul'}`}
            >
              {p.name} <span className="opacity-80">· {formatPrice(p.price)}{p.price ? '/mês' : ''}</span>
            </a>
          ))}
        </nav>
          </div>
        </div>
          {/* cartões de vidro flutuando, como na referência */}
          <div className="relative mx-auto mt-4 h-[31rem] w-full max-w-md sm:h-[34rem] lg:mt-0 lg:h-[36rem] lg:max-w-lg">
            <SetaRabisco className="absolute -left-2 top-6 hidden h-24 w-28 sm:block" />
            <div className="absolute left-0 top-0 w-[15.5rem] sm:left-4 sm:w-64" style={par(-16)}>
              <div className="flutua" style={{ ['--r' as string]: '-5deg', ['--t' as string]: '8s' }}>
                <div className="vidro rounded-[2rem] p-2"><TelegramMsg /></div>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-[15.5rem] sm:right-8 sm:w-64" style={par(18)}>
              <div className="flutua" style={{ ['--r' as string]: '4deg', ['--t' as string]: '9s', ['--dl' as string]: '-3s' }}>
                <div className="vidro rounded-[2rem] p-2"><PostCard oferta={OFERTA} /></div>
              </div>
              <Faiscas className="absolute -left-8 top-4 h-12 w-12" />
            </div>
            {/* adesivo giratório */}
            <a
              href={links.signup()}
              onClick={() => track('cta_gratis_click', { secao: 'adesivo' })}
              aria-label="Começar grátis, sem cartão"
              className="absolute right-0 top-2 z-10 grid h-32 w-32 place-items-center rounded-full bg-limao text-azul-noite shadow-xl transition hover:scale-110 sm:h-36 sm:w-36 lg:-top-6"
            >
              <svg viewBox="0 0 120 120" className="gira-lento absolute inset-0" aria-hidden="true">
                <defs><path id="circ" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
                <text className="font-titulo" fontSize="11" fontWeight="800" fill="#000b33"><textPath href="#circ" textLength="272" lengthAdjust="spacing">COMEÇAR GRÁTIS • SEM CARTÃO •</textPath></text>
              </svg>
              <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true" fill="none"><path d="M8 36 C 14 10, 30 40, 40 12 M40 12 L 28 14 M40 12 L 38 24" stroke="#000b33" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
      </div>
    </section>
  )
}
