# Site de vendas do Achadinho Pro

Página de divulgação (React + Vite + TypeScript + Tailwind, pré-renderizada). Leva o visitante ao painel
(`bot.raizdev.com.br`) para criar a conta grátis ou assinar.

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # gera dist/ com HTML pré-renderizado
npm run lint && npm run typecheck && npm test
```
- Planos e preços: `src/config/plans.ts` (espelham o backend).
- Dados da empresa/suporte: `src/config/site.ts` (valores `TODO` são exemplos).
- Cores: `src/styles/globals.css` (tokens). Publicação: veja `PUBLICAR.md`.
# site-boot-vendas
