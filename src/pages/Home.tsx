import { Hero } from '../components/Hero'
import { Marquee } from '../components/Marquee'
import { Steps } from '../components/Steps'
import { Features } from '../components/Features'
import { Showcase } from '../components/Showcase'
import { Pricing } from '../components/Pricing'
import { Faq, PERGUNTAS } from '../components/Faq'
import { FinalCta } from '../components/FinalCta'
import { StickyCta } from '../components/StickyCta'
import { OndaDivisoria } from '../components/Scribbles'
import { Seo } from '../components/Seo'
import { PLANS } from '../config/plans'
import { SITE } from '../config/site'

export function Home() {
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: SITE.name,
      applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android, iOS', description: SITE.description,
      offers: PLANS.map((p) => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'BRL' })),
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: PERGUNTAS.map((p) => ({ '@type': 'Question', name: p.q, acceptedAnswer: { '@type': 'Answer', text: p.a } })),
    },
  ]
  return (
    <>
      <Seo titulo="Achadinho Pro: bot de ofertas que posta sozinho no Telegram e WhatsApp" caminho="/" jsonLd={jsonLd} />
      <Hero />
      <OndaDivisoria de="#0131CD" para="#ffffff" />
      <Marquee />
      <Steps />
      <Pricing />
      <OndaDivisoria de="#f4f6ff" para="#0131CD" className="rotate-180" />
      <Features />
      <OndaDivisoria de="#0131CD" para="#ffffff" />
      <Showcase />
      <Faq />
      <FinalCta />
      <StickyCta />
    </>
  )
}
