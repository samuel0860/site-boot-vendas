import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from './Button'
import { Logo } from './Logo'
import { useLinks } from '../lib/useLinks'
import { track } from '../lib/analytics'

const LINKS = [
  { href: '/#como-funciona', label: 'Como funciona' },
  { href: '/#recursos', label: 'Recursos' },
  { href: '/#planos', label: 'Planos' },
  { href: '/#perguntas', label: 'Perguntas' },
]

export function Header() {
  const [aberto, setAberto] = useState(false)
  const links = useLinks()
  const pill =
    'rounded-full border border-white/70 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-white hover:text-azul'

  return (
    <header className="on-azul fixed inset-x-0 top-0 z-50 text-white">
      <div className="mx-auto mt-3 flex max-w-7xl items-center justify-between gap-4 rounded-full bg-azul/70 px-4 py-2.5 backdrop-blur-md sm:px-6">
        <a href="/" aria-label="Achadinho Pro, página inicial"><Logo /></a>
        <nav aria-label="Principal" className="hidden items-center gap-2 lg:flex">
          {LINKS.map((l) => <a key={l.href} href={l.href} className={pill}>{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <a href={links.login()} onClick={() => track('entrar_click')} className="hidden text-sm font-semibold hover:underline sm:inline">Entrar</a>
          <Button tamanho="sm" className="whitespace-nowrap" href={links.signup()} onClick={() => track('cta_gratis_click', { secao: 'topo' })}>Começar grátis</Button>
          <button
            type="button"
            className="rounded-full border border-white/70 p-2 lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {aberto && (
        <nav id="menu-movel" aria-label="Menu" className="mx-3 mt-2 grid gap-2 rounded-3xl bg-azul-escuro/95 p-4 backdrop-blur-md lg:hidden">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setAberto(false)} className="rounded-2xl px-4 py-3 font-semibold hover:bg-white/10">{l.label}</a>
          ))}
          <a href={links.login()} className="rounded-2xl px-4 py-3 font-semibold hover:bg-white/10">Entrar</a>
        </nav>
      )}
    </header>
  )
}
