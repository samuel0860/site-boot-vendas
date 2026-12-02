import { Button } from '../components/Button'
import { Seo } from '../components/Seo'

export function NotFound() {
  return (
    <section className="on-azul grade relative grid min-h-screen place-items-center overflow-hidden bg-azul px-5 text-center text-white">
      <Seo titulo="Página não encontrada | Achadinho Pro" caminho="/404" noindex />
      <div className="blob left-10 top-20 h-72 w-72 bg-limao/30" aria-hidden="true" />
      <div className="relative">
        <p className="flutua font-titulo text-[clamp(6rem,25vw,16rem)] font-extrabold leading-none texto-arco-iris">404</p>
        <h1 className="mt-2 font-titulo text-3xl font-extrabold uppercase">Essa oferta sumiu</h1>
        <p className="mt-3 text-white/85">A página que você procura não existe mais ou nunca existiu.</p>
        <Button className="mt-8" tamanho="lg" href="/">Voltar para o início</Button>
      </div>
    </section>
  )
}
