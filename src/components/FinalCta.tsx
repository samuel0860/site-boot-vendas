import { Button } from './Button'
import { Estrela } from './Scribbles'
import { useLinks } from '../lib/useLinks'
import { track } from '../lib/analytics'

export function FinalCta() {
  const links = useLinks()
  return (
    <section className="relative isolate overflow-hidden bg-limao px-5 py-24 text-center text-azul-noite sm:py-32">
      <div className="blob -left-20 top-0 h-72 w-72 bg-white/50" aria-hidden="true" />
      <div className="blob -right-16 bottom-0 h-80 w-80 bg-rosa/50" style={{ ['--t' as string]: '19s' }} aria-hidden="true" />
      <Estrela cor="#0131CD" className="flutua absolute left-[12%] top-16 h-10 w-10" />
      <Estrela cor="#0131CD" className="flutua absolute bottom-16 right-[14%] h-8 w-8" />
      <div className="relative mx-auto max-w-4xl">
        <h2 className="font-titulo text-5xl font-extrabold uppercase leading-[.95] tracking-tight sm:text-7xl">Comece grátis agora</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg font-medium">Crie a conta, ligue o seu bot e deixe as ofertas saírem sozinhas. Sem cartão de crédito.</p>
        <Button className="mt-9" variante="azul" tamanho="lg" href={links.signup()} onClick={() => track('cta_gratis_click', { secao: 'final' })}>Começar grátis</Button>
      </div>
    </section>
  )
}
