import { analyticsEnabled, SITE } from '../config/site'
import { getConsent } from './consent'

type Dados = Record<string, string | number | boolean>
type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

let loaded = false

/** Só carrega GA4/Meta Pixel depois do "Aceitar". Sem IDs configurados, não faz nada. */
export function loadTrackers() {
  if (loaded || !analyticsEnabled || getConsent() !== 'aceito') return
  loaded = true
  if (SITE.analytics.ga4) {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE.analytics.ga4)}`
    document.head.appendChild(s)
    window.dataLayer = window.dataLayer || []
    window.gtag = function (...args: unknown[]) {
      window.dataLayer!.push(args)
    }
    window.gtag('js', new Date())
    window.gtag('config', SITE.analytics.ga4, { anonymize_ip: true })
  }
}

/** Registra um evento. Sem consentimento, não faz nada. Nunca envie dados pessoais. */
export function track(evento: string, dados: Dados = {}) {
  if (typeof window === 'undefined' || !analyticsEnabled || getConsent() !== 'aceito') return
  loadTrackers()
  window.gtag?.('event', evento, dados)
}
