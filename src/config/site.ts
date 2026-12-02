// Dados do site. Tudo que está marcado com TODO é exemplo: troque pelos dados reais antes de publicar.
export const SITE = {
  name: 'Achadinho Pro',
  url: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://TODO-dominio-do-site.com.br',
  description:
    'Monte um bot que acha promoções na Shopee, Mercado Livre, Amazon e TikTok Shop e posta sozinho no seu Telegram e WhatsApp, com o seu link de afiliado. Comece grátis.',
  support: {
    whatsapp: 'https://wa.me/5500000000000', // TODO: WhatsApp de suporte (fictício)
    whatsappLabel: '(00) 00000-0000', // TODO
    email: 'contato@TODO-dominio-do-site.com.br', // TODO
  },
  company: {
    legalName: 'TODO Razão Social Ltda.', // TODO
    document: 'CNPJ 00.000.000/0001-00', // TODO (fictício)
  },
  analytics: {
    ga4: (import.meta.env.VITE_GA4_ID as string | undefined) || '',
    metaPixel: (import.meta.env.VITE_META_PIXEL_ID as string | undefined) || '',
  },
} as const

export const analyticsEnabled = Boolean(SITE.analytics.ga4 || SITE.analytics.metaPixel)
