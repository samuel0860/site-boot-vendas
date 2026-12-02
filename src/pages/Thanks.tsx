import { useEffect } from 'react'
import { Button } from '../components/Button'
import { Seo } from '../components/Seo'
import { useLinks } from '../lib/useLinks'
import { track } from '../lib/analytics'

export function Thanks() {
  const links = useLinks()
  useEffect(() => { track('obrigado_view') }, [])
  return (
    <section className="on-azul grade relative grid min-h-screen place-items-center overflow-hidden bg-azul px-5 text-center text-white">
      <Seo titulo="Obrigado | Achadinho Pro" caminho="/obrigado" noindex />
      <div className="relative max-w-xl">
        <h1 className="font-titulo text-5xl font-extrabold uppercase leading-none">Falta só um passo</h1>
        <p className="mt-4 text-lg text-white/90">Vá para o painel, crie a conta grátis e ligue o seu primeiro bot.</p>
        <Button className="mt-8" tamanho="lg" href={links.signup()}>Ir para o painel</Button>
      </div>
    </section>
  )
}
