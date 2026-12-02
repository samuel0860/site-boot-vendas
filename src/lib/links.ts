import type { PlanKey } from '../config/plans'

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const

export function panelBase(): string {
  const base = (import.meta.env.VITE_PANEL_URL as string | undefined) || 'https://bot.raizdev.com.br'
  return base.replace(/\/+$/, '')
}

/** Monta um link do painel repassando os UTM que chegaram na URL do site. */
export function buildPanelLink(path: string, extra: Record<string, string> = {}, search = ''): string {
  const url = new URL(panelBase() + path)
  const incoming = new URLSearchParams(search)
  for (const key of UTM_KEYS) {
    const value = incoming.get(key)
    if (value) url.searchParams.set(key, value)
  }
  for (const [k, v] of Object.entries(extra)) url.searchParams.set(k, v)
  return url.toString()
}

export const signupLink = (search = '', plan?: PlanKey) =>
  buildPanelLink('/admin/signup', plan && plan !== 'gratis' ? { plan } : {}, search)
export const loginLink = (search = '') => buildPanelLink('/admin/login', {}, search)
export const guideLink = () => buildPanelLink('/admin/ajuda')
export const termsLink = () => buildPanelLink('/termos')
export const privacyLink = () => buildPanelLink('/privacidade')
