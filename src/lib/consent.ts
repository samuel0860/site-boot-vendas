const KEY = 'achadinho-cookies'
export type Consent = 'aceito' | 'recusado' | null

export function getConsent(): Consent {
  if (typeof window === 'undefined') return null
  const v = window.localStorage.getItem(KEY)
  return v === 'aceito' || v === 'recusado' ? v : null
}

export function setConsent(v: Exclude<Consent, null>) {
  window.localStorage.setItem(KEY, v)
  window.dispatchEvent(new Event('consent-change'))
}
