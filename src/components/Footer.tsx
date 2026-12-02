import { Logo } from './Logo'
import { SITE } from '../config/site'
import { guideLink, loginLink, privacyLink, termsLink } from '../lib/links'

export function Footer() {
  const ano = new Date().getFullYear()
  const a = 'hover:text-limao hover:underline'
  return (
    <footer className="on-azul bg-azul-noite px-5 py-14 text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm">Bots de ofertas que postam sozinhos no Telegram e no WhatsApp.</p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="mb-3 font-titulo text-sm font-bold uppercase tracking-widest text-limao">Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a className={a} href={termsLink()}>Termos de uso</a></li>
            <li><a className={a} href={privacyLink()}>Política de privacidade</a></li>
            <li><a className={a} href={loginLink()}>Entrar</a></li>
            <li><a className={a} href={guideLink()}>Guia</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-titulo text-sm font-bold uppercase tracking-widest text-limao">Suporte</h2>
          <ul className="space-y-2 text-sm">
            <li><a className={a} href={SITE.support.whatsapp}>WhatsApp {SITE.support.whatsappLabel}</a></li>
            <li><a className={a} href={`mailto:${SITE.support.email}`}>{SITE.support.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/15 pt-6 text-xs text-white/60">
        <p>Shopee, Mercado Livre, Amazon, TikTok, Telegram e WhatsApp são marcas dos seus donos. O Achadinho Pro não é afiliado nem endossado por elas.</p>
        <p className="mt-2">© {ano} {SITE.company.legalName} · {SITE.company.document}</p>
      </div>
    </footer>
  )
}
