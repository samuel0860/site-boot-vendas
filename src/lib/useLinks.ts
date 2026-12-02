import { useEffect, useState } from 'react'
import { loginLink, signupLink } from './links'
import type { PlanKey } from '../config/plans'

/** Links do painel com UTM. No HTML pré-renderizado vão sem UTM; ao abrir no navegador, ganham os UTM da URL. */
export function useLinks() {
  const [search, setSearch] = useState('')
  useEffect(() => setSearch(window.location.search), [])
  return {
    signup: (plan?: PlanKey) => signupLink(search, plan),
    login: () => loginLink(search),
  }
}
