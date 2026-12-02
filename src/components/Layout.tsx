import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { CookieBanner } from './CookieBanner'

export function Layout() {
  useEffect(() => { document.documentElement.classList.add('js-ready') }, [])
  return (
    <>
      <a href="#conteudo" className="sr-only z-[70] rounded-full bg-limao px-4 py-2 font-bold text-azul-noite focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo"><Outlet /></main>
      <Footer />
      <CookieBanner />
    </>
  )
}
