import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Pricing } from '../src/components/Pricing'
import { Faq, PERGUNTAS } from '../src/components/Faq'
import { Header } from '../src/components/Header'
import { PLANS } from '../src/config/plans'
import { track } from '../src/lib/analytics'

describe('planos', () => {
  it('mostra os 3 planos com os links certos', () => {
    render(<Pricing />)
    expect(screen.getAllByRole('article')).toHaveLength(PLANS.length)
    expect(screen.getByRole('link', { name: 'Começar grátis' })).toHaveAttribute('href', 'https://bot.raizdev.com.br/admin/signup')
    expect(screen.getByRole('link', { name: 'Assinar o Pro' })).toHaveAttribute('href', expect.stringContaining('plan=pro'))
    expect(screen.getByRole('link', { name: 'Assinar a Agência' })).toHaveAttribute('href', expect.stringContaining('plan=agencia'))
    expect(screen.getByText('Mais escolhido')).toBeInTheDocument()
  })
})

describe('perguntas frequentes', () => {
  it('abre e fecha com aria-expanded', async () => {
    render(<Faq />)
    const botao = screen.getByRole('button', { name: PERGUNTAS[0].q })
    expect(botao).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region', { name: PERGUNTAS[0].q })).toBeVisible()
    await userEvent.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('menu', () => {
  it('abre o menu no celular', async () => {
    render(<Header />)
    const botao = screen.getByRole('button', { name: 'Abrir menu' })
    await userEvent.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'true')
    const menu = screen.getByRole('navigation', { name: 'Menu' })
    expect(within(menu).getByRole('link', { name: 'Planos' })).toBeInTheDocument()
  })
})

describe('medição', () => {
  it('não faz nada sem consentimento', () => {
    expect(() => track('cta_gratis_click', { secao: 'hero' })).not.toThrow()
    expect(window.gtag).toBeUndefined()
  })
})
