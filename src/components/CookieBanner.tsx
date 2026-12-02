import { useEffect, useState } from 'react'
import { analyticsEnabled } from '../config/site'
import { getConsent, setConsent } from '../lib/consent'
import { loadTrackers } from '../lib/analytics'
import { privacyLink } from '../lib/links'

/** Só aparece se houver GA4/Meta Pixel configurado. Sem "Aceitar", nenhum rastreador carrega. */
export function CookieBanner() {
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    if (!analyticsEnabled) return
    if (getConsent() === null) setVisivel(true)
    else loadTrackers()
  }, [])
  if (!visivel) return null
  const escolher = (v: 'aceito' | 'recusado') => { setConsent(v); setVisivel(false); loadTrackers() }
  return (
    <div role="dialog" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-3xl bg-azul-noite p-5 text-sm text-white shadow-2xl">
      <p>Usamos cookies de medição para entender o que funciona no site. Você escolhe. <a className="font-semibold text-limao underline" href={privacyLink()}>Política de privacidade</a></p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => escolher('aceito')} className="rounded-full bg-limao px-5 py-2 font-bold text-azul-noite">Aceitar</button>
        <button type="button" onClick={() => escolher('recusado')} className="rounded-full border border-white/60 px-5 py-2 font-bold">Recusar</button>
      </div>
    </div>
  )
}
