import { useEffect, useState } from 'react'
import { Button } from './Button'
import { useLinks } from '../lib/useLinks'
import { track } from '../lib/analytics'

/** Barra fixa no celular: aparece depois de rolar um pouco, com o caminho curto para o cadastro e para os planos. */
export function StickyCta() {
  const [ver, setVer] = useState(false)
  const links = useLinks()
  useEffect(() => {
    const on = () => setVer(window.scrollY > 500)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div
      aria-hidden={!ver}
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 bg-azul-noite/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden ${ver ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <Button className="flex-1" tamanho="sm" tabIndex={ver ? 0 : -1} href={links.signup()} onClick={() => track('cta_gratis_click', { secao: 'barra_fixa' })}>Começar grátis</Button>
      <a href="#planos" tabIndex={ver ? 0 : -1} className="rounded-full border-2 border-white/80 px-4 py-2 font-titulo text-sm font-bold text-white">Ver planos</a>
    </div>
  )
}
