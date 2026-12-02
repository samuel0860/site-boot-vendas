// FONTE ÚNICA dos planos do site de vendas.
// Espelha o backend (Boot-Telegram/core/plans.py). Preços PROVISÓRIOS: o dono define os finais.
export type PlanKey = 'gratis' | 'pro' | 'agencia'

export interface Plan {
  key: PlanKey
  name: string
  price: number // R$ por mês (0 = grátis)
  tagline: string
  features: string[]
  cta: string
  highlight?: boolean
  badge?: string
}

export const PLANS: Plan[] = [
  {
    key: 'gratis',
    name: 'Grátis',
    price: 0,
    tagline: 'Para conhecer: 1 bot no Telegram e 3 posts por dia.',
    features: [
      '1 bot de ofertas no Telegram',
      '3 posts por dia',
      'Shopee, Mercado Livre, Amazon e TikTok Shop',
      'Postar pelo link',
      'Painel no site e no app',
    ],
    cta: 'Começar grátis',
  },
  {
    key: 'pro',
    name: 'Pro',
    price: 49,
    tagline: 'Posts sem limite, WhatsApp e 3 bots.',
    features: [
      '3 bots de ofertas',
      'Posts sem limite',
      'Grupos do WhatsApp',
      'Financeiro com comissões',
      'Bot de vendas com PIX',
      'Tudo do plano Grátis',
    ],
    cta: 'Assinar o Pro',
    highlight: true,
    badge: 'Mais escolhido',
  },
  {
    key: 'agencia',
    name: 'Agência',
    price: 129,
    tagline: 'Para quem cuida de vários grupos e clientes.',
    features: [
      '10 bots de ofertas',
      'Posts sem limite',
      'Vários números de WhatsApp',
      'Suporte prioritário',
      'Tudo do plano Pro',
    ],
    cta: 'Assinar a Agência',
  },
]

export const formatPrice = (price: number) =>
  price === 0 ? 'R$ 0' : `R$ ${price.toLocaleString('pt-BR')}`
