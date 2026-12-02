import { Check } from 'lucide-react'
import { PLANS, formatPrice } from '../config/plans'
import { Button } from './Button'
import { useLinks } from '../lib/useLinks'
import { useReveal } from '../lib/useReveal'
import { track } from '../lib/analytics'
import { useEffect, useRef } from 'react'

export function Pricing() {
  const links = useLinks()
  const ref = useReveal<HTMLDivElement>()
  const sec = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sec.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { track('scroll_planos'); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={sec} id="planos" className="relative overflow-hidden bg-azul-suave px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-titulo text-4xl font-extrabold uppercase leading-none tracking-tight text-azul sm:text-6xl">Escolha o seu plano</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-azul-escuro/75">Comece de graça, sem cartão. Quando quiser mais, é só assinar. Pagamento e cancelamento são feitos no painel, pela Kiwify.</p>
        <div ref={ref} className="reveal mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <article key={p.key} className={`tilt relative flex flex-col rounded-[2rem] p-8 ${p.highlight ? 'on-azul bg-azul text-white shadow-[0_30px_70px_-20px_rgba(1,49,205,.7)] lg:-my-4' : 'bg-white text-azul-escuro shadow-xl'}`}>
              {p.badge && <span className="pulsa absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-limao px-5 py-1.5 font-titulo text-sm font-extrabold text-azul-noite">{p.badge}</span>}
              <h3 className="font-titulo text-2xl font-extrabold">{p.name}</h3>
              <p className="mt-1 min-h-12 text-sm opacity-80">{p.tagline}</p>
              <p className="mt-5 font-titulo text-5xl font-extrabold">{formatPrice(p.price)}<span className="text-base font-semibold opacity-70">{p.price === 0 ? '' : ' por mês'}</span></p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-limao text-azul-noite"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>{f}</li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variante={p.highlight || p.key === 'gratis' ? 'principal' : 'azul'}
                href={links.signup(p.key)}
                onClick={() => track(p.key === 'gratis' ? 'cta_gratis_click' : 'plano_click', p.key === 'gratis' ? { secao: 'planos' } : { plano: p.key })}
              >{p.cta}</Button>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-azul-escuro/60">Ao assinar, você escolhe o plano pelo painel. Se o plano vencer, a conta volta ao plano Grátis.</p>
      </div>
    </section>
  )
}
