import { buildPanelLink, signupLink, loginLink } from '../src/lib/links'

describe('links do painel', () => {
  it('cadastro grátis não leva plano', () => {
    expect(signupLink()).toBe('https://bot.raizdev.com.br/admin/signup')
  })
  it('Pro e Agência levam o plano', () => {
    expect(signupLink('', 'pro')).toBe('https://bot.raizdev.com.br/admin/signup?plan=pro')
    expect(signupLink('', 'agencia')).toBe('https://bot.raizdev.com.br/admin/signup?plan=agencia')
  })
  it('repassa só os UTM conhecidos', () => {
    const l = buildPanelLink('/admin/signup', {}, '?utm_source=ig&utm_campaign=x&outro=1')
    expect(l).toContain('utm_source=ig')
    expect(l).toContain('utm_campaign=x')
    expect(l).not.toContain('outro')
  })
  it('login também repassa UTM', () => {
    expect(loginLink('?utm_medium=cpc')).toBe('https://bot.raizdev.com.br/admin/login?utm_medium=cpc')
  })
})
