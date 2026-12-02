# PROMPT — Site de vendas (funil) do Achadinho Pro, em React

> Como usar: abra o Claude Code nesta pasta (`/srv/apps/sa/site-vendas-bot`) e peça: **"Siga o PROMPT_SITE.md"**.
> Antes, coloque a foto de referência do layout em `referencia/` (qualquer nome, PNG ou JPG). Se houver mais de uma
> imagem, numere na ordem da página (`01-topo.png`, `02-planos.png`...).
> Responda **sempre em português do Brasil**: conversa, comentários, textos do site, commits e documentação.

---

## 1. Contexto

O **Achadinho Pro** é um sistema (SaaS) que monta bots de ofertas: acha promoções na Shopee, Mercado Livre, Amazon e
TikTok Shop, coloca o link de afiliado do cliente e publica sozinho em grupos do Telegram e do WhatsApp. O cliente
configura tudo em um painel (site) e também no app (Android/iOS). O painel e a API já existem e estão em produção:

- Painel do sistema: **https://bot.raizdev.com.br** (cadastro em `/admin/signup`, entrar em `/admin/login`,
  termos em `/termos`, privacidade em `/privacidade`, guia em `/admin/ajuda`).
- Código do sistema: `/srv/apps/sa/Boot-Telegram` (FastAPI). **Leia `docs/API.md` e `core/plans.py`** antes de começar.
- App: `/srv/apps/sa/app-boot` (Flutter). Não mexa nele.

**O que você vai construir:** o **site de divulgação e vendas** (a "página de funil"). Ele **não** cria conta, **não** cobra
e **não** guarda dados de cliente. A função dele é convencer e **mandar o visitante para o painel**, onde ele cria a conta
grátis ou assina:

```
Anúncio / Instagram / Google ──► Site de vendas (este projeto)
                                     │  "Começar grátis"        → https://bot.raizdev.com.br/admin/signup
                                     │  "Comprar" (Pro/Agência) → https://bot.raizdev.com.br/admin/signup?plan=pro
                                     │  "Entrar"                → https://bot.raizdev.com.br/admin/login
                                     ▼
                         Painel (cadastro, plano Grátis, pagamento pela Kiwify)
```

Existe um **plano Grátis com 1 bot, no Telegram, 3 posts por dia** para o cliente testar. É a porta de entrada do funil:
o botão principal de toda a página é **"Começar grátis"** (sem cartão de crédito).

## 2. Objetivo e métricas

1. Maximizar o número de **cadastros grátis** (clique em "Começar grátis" que chega no cadastro).
2. Levar quem já está decidido direto para **assinar Pro ou Agência**.
3. Passar confiança: mostrar como funciona, o que cada plano dá, perguntas comuns e quem está por trás.

Medir (ver seção 8): visualização da página, clique em cada botão, rolagem até planos, abertura de FAQ.

## 3. Marca e design

### 3.1 Paleta (obrigatória)

| Nome | Cor | Uso |
|---|---|---|
| Azul | `#0131CD` | fundo do topo, títulos fortes, blocos de destaque, botão secundário |
| Branco | `#FFFFFF` | fundo das seções claras, texto sobre o azul |
| Verde-limão | `#B9FC01` | **botão principal (CTA)**, selos, realces, ícones de "ok" |

Regras de uso (contraste de acessibilidade, WCAG AA):
- Botão principal = fundo `#B9FC01` com texto **azul escuro** (`#0131CD` ou mais escuro). Nunca texto limão sobre branco.
- Texto branco sobre `#0131CD` é permitido (contraste alto).
- Cinzas e tons derivados (azul bem escuro para texto, azul bem claro para fundos suaves) podem ser **derivados** destas 3
  cores. Defina tudo como variáveis (CSS custom properties / tokens do Tailwind), sem cores soltas no código.
- Alternar seções azul e branca para dar ritmo. Máximo de uma seção "limão" cheia (a faixa final de chamada).

### 3.2 Referência visual

A foto em `referencia/` é o **exemplo de layout** a seguir: estrutura, espaçamentos, tamanho de títulos, estilo dos
cartões e dos botões. **Leia a(s) imagem(ns) antes de desenhar qualquer coisa** e descreva para o dono, em poucas linhas,
como você entendeu o layout (para ele corrigir cedo). Siga o layout da referência, mas com **a nossa paleta, os nossos
textos e o nosso produto**. Não copie logotipo, nome, fotos nem textos da referência.

### 3.3 Identidade

- Nome: **Achadinho Pro**. Ícone: etiqueta de preço (o do painel). Use como base
  `/srv/apps/sa/Boot-Telegram/static/images/favicon.svg` (copie para este projeto; recolora para a paleta se precisar).
- Tipografia: uma fonte geométrica forte para títulos e uma legível para texto (sugestão: *Sora* ou *Plus Jakarta Sans*
  + *Inter*). **Hospede as fontes no próprio site** (pacotes `@fontsource/*`), sem Google Fonts (LGPD, velocidade).
- Tom de voz: direto, amigo, sem jargão. Fale com quem **divulga ofertas e quer ganhar comissão**, não com programador.
- Cantos arredondados, sombras suaves, ícones de linha (ex.: `lucide-react`), animações leves e que respeitam
  `prefers-reduced-motion`.

## 4. Páginas e seções

### 4.1 Página inicial (`/`) — nesta ordem (ajuste à referência)

1. **Barra de topo:** logo, links (Como funciona, Recursos, Planos, Perguntas), "Entrar" (texto) e **"Começar grátis"** (botão).
   No celular vira menu.
2. **Hero:** título que promete o resultado ("Seu canal de ofertas postando sozinho, 24 horas por dia" é só sugestão),
   subtítulo, botão **Começar grátis** + link "Ver como funciona", e abaixo do botão a frase "Plano grátis para testar. Sem
   cartão." À direita (ou abaixo, no celular): **prévia do post** no Telegram (celular com a mensagem de oferta; veja o
   modelo real: 🆘 chamada, "Por R$ … no pix 👑", ⚠️ cupom, link).
3. **Funciona com:** Shopee, Mercado Livre, Amazon, TikTok Shop, Telegram, WhatsApp — **só os nomes em texto/etiquetas**.
   Não use logotipos oficiais e não sugira parceria. Inclua a nota "Marcas pertencem aos seus donos".
4. **Como funciona (3 a 5 passos):** 1. Crie a conta grátis → 2. Conecte a loja e o seu bot do Telegram → 3. Escolha o que
   postar (palavras-chave, desconto mínimo) → 4. O bot posta sozinho, com o seu link de afiliado.
5. **Recursos:** cartões curtos. Use o que o sistema realmente faz: busca automática, link de afiliado do próprio cliente,
   **produtos diversos** (sem repetir parecidos), **detector de desconto falso**, modelo de post editável, horários e ritmo,
   WhatsApp com aquecimento, financeiro com comissões, bot de vendas com PIX, painel no site e **app** (Android/iOS).
6. **Prévia do painel/app:** capturas de tela do painel e do app. Peça ao dono as imagens reais (não invente telas).
   Enquanto não houver, use molduras com marcador "captura aqui" claramente marcadas para troca.
7. **Planos (`#planos`):** 3 cartões — **Grátis**, **Pro** (destacado "Mais escolhido"), **Agência**. Botões:
   - Grátis → `…/admin/signup` ("Começar grátis")
   - Pro → `…/admin/signup?plan=pro` ("Assinar o Pro")
   - Agência → `…/admin/signup?plan=agencia` ("Assinar a Agência")
   Dados dos planos: veja a seção 6.2. **Nunca escreva preço fixo espalhado pelo código**: um único arquivo/fonte.
8. **Perguntas frequentes:** acordeão acessível (teclado e leitor de tela). Sugestões de pergunta: preciso de cartão para o
   grátis? funciona no WhatsApp? preciso ser afiliado das lojas? posso cancelar quando quiser? o que acontece se o plano
   vencer (volta ao Grátis)? meus dados ficam seguros (LGPD)? tem app?
9. **Chamada final** (faixa limão ou azul): "Comece grátis agora" + botão.
10. **Rodapé:** logo, links (Termos, Privacidade, Entrar, Guia), contato de suporte, razão social e CPF/CNPJ do dono
    (configuráveis, ver seção 6.4), aviso das marcas e "© ano".

### 4.2 Outras páginas

- `/termos` e `/privacidade`: **não duplique o texto**. Os documentos oficiais vivem no painel
  (`https://bot.raizdev.com.br/termos` e `/privacidade`); o rodapé aponta para eles.
- `/obrigado` (opcional): confirma o clique e leva ao painel (útil para medir conversão).
- `404` amigável com botão para a página inicial.

## 5. Tecnologia

- **React 18 + TypeScript + Vite.** Sugestão: **Tailwind CSS**, **React Router**, `lucide-react`, `react-helmet-async`
  (ou o mecanismo de `<head>` do pré-render). Confirme a escolha com o dono em 1 linha antes de instalar.
- **SEO é importante** (o dono vai anunciar e quer aparecer no Google): gere **HTML estático pré-renderizado** das páginas
  (ex.: `vite-react-ssg`) em vez de depender só de renderização no navegador. Cada página com `title`, `description`,
  Open Graph e Twitter Card (imagem 1200×630 na paleta), `canonical`, `lang="pt-BR"`, `sitemap.xml`, `robots.txt` e dados
  estruturados `SoftwareApplication`/`FAQPage`.
- **Mobile primeiro** (a maior parte do tráfego vem do celular): testar 360, 390, 768, 1024 e 1440 px, sem rolagem lateral.
- **Desempenho:** meta de Lighthouse ≥ 90 em Desempenho, Acessibilidade, Boas práticas e SEO. Imagens em AVIF/WebP com
  `width`/`height`, `loading="lazy"` abaixo da dobra, sem bibliotecas pesadas à toa.
- **Acessibilidade:** HTML semântico, foco visível, navegação por teclado, `alt` útil, contraste AA, `aria` no acordeão e no menu.
- **Estrutura sugerida:**
  ```
  src/
    config/        site.ts (URLs, contato, empresa), plans.ts (planos e preços — fonte única)
    components/    Header, Hero, PhoneMockup, Steps, Features, Pricing, Faq, FinalCta, Footer, Button
    pages/         Home, NotFound, Thanks
    lib/           links.ts (monta links do painel com UTM), analytics.ts, consent.ts
    styles/        tokens (cores, fontes), globals
  tests/           testes dos componentes e dos links
  ```
- **Testes:** Vitest + Testing Library (links dos botões, planos renderizados, acordeão, menu) e `npm run build` sem erro.
  Lint (ESLint) e `tsc --noEmit` limpos.

## 6. Integração com o sistema (Boot-Telegram)

### 6.1 Links do painel

Centralize em `src/lib/links.ts`. A base vem de variável de ambiente (`VITE_PANEL_URL`, padrão
`https://bot.raizdev.com.br`). Todo link para o painel **repassa os parâmetros UTM** (`utm_source`, `utm_medium`,
`utm_campaign`, `utm_content`, `utm_term`) que chegaram na URL do site, para o dono medir de onde veio cada cadastro.

### 6.2 Planos e preços

Hoje (valores **provisórios** em `core/plans.py`): Grátis R$ 0 (1 bot no Telegram, 3 posts/dia), Pro R$ 49/mês
(3 bots, posts sem limite, WhatsApp, financeiro, bot de vendas com PIX), Agência R$ 129/mês (10 bots, vários números de
WhatsApp, suporte prioritário). O dono vai definir os preços finais.

- **Fase 1:** os planos ficam em `src/config/plans.ts` (um único lugar), com um comentário avisando que espelham o backend.
- **Fase 2 (recomendada, exige mexer no Boot-Telegram):** criar `GET /api/v1/public/plans` **sem login**, só com os dados
  públicos de cada plano (nome, preço, texto, lista de recursos, limites), com cache curto, e liberar **CORS apenas para o
  domínio do site de vendas e só para essa rota**. O site passa a ler daí (com `plans.ts` como reserva se a API cair),
  assim **preço e recursos nunca ficam diferentes entre o site de vendas e o painel**.

### 6.3 O que precisa existir no backend para o botão "Assinar" funcionar bem

Hoje o painel cria a conta no plano Grátis e o pagamento (Kiwify) é feito depois, em **Meu plano**. Para o funil direto:

1. `/admin/signup?plan=pro|agencia` e `/admin/login?plan=…` devem **guardar o plano escolhido** na sessão e, depois do cadastro
   ou do login, levar o cliente para a tela de **Meu plano** (`/admin/billing`) com aquele plano em destaque e o botão de pagar.
   Valor inválido em `plan` é ignorado (cai no fluxo normal). O cliente **sempre** passa pelos Termos/LGPD do cadastro.
2. (Opcional) guardar o UTM de origem na conta, para um relatório "de onde vêm os cadastros".
3. Tudo com testes (`make test`), documentado em `docs/API.md`, e **o app continua funcionando** (o app não vende plano).

**Combine com o dono antes de alterar o backend.** Faça essas mudanças em um commit separado, no repositório do
Boot-Telegram, e avise-o que a produção precisa ser atualizada (`git pull`, `docker compose up -d --build`).

### 6.4 Dados que só o dono tem (pergunte, não invente)

`SUPPORT_CONTACT` (WhatsApp/Telegram de suporte), razão social e CPF/CNPJ, e-mail de contato, redes sociais, domínio final
do site, IDs de análise (GA4/Meta Pixel). Deixe tudo em `src/config/site.ts`/variáveis de ambiente, com valores de exemplo
claramente marcados (`TODO`) e **sem** inventar números.

## 7. Conteúdo: honestidade e LGPD (obrigatório)

- **Nada de promessa de ganho.** Não escreva "ganhe R$ X por mês", "renda extra garantida" nem simulações de lucro.
  Pode dizer que o cliente **recebe a comissão das lojas pelo próprio link de afiliado**, sem prometer valor.
- **Nada falso:** sem depoimentos, avaliações, números de clientes, selos ou "vagas limitadas" inventados. Se o dono quiser
  prova social, ele fornece depoimentos reais e autorizados; até lá, a seção **não aparece**.
- **Marcas:** cite Shopee, Mercado Livre, Amazon, TikTok, Telegram e WhatsApp só como texto e com o aviso de que são marcas
  dos seus donos e que o Achadinho Pro **não é afiliado nem endossado por elas**.
- **Plano Grátis:** diga exatamente o limite (1 bot, Telegram, 3 posts por dia) e o que muda ao assinar.
- **Cookies/LGPD:** só carregue GA4/Meta Pixel **depois do consentimento** (faixa de cookies simples, com "Aceitar" e
  "Recusar", e a escolha guardada). Sem consentimento, nenhum rastreador carrega. Link para a política de privacidade.
- **Preços:** mostre "por mês", o que está incluso e como cancelar. Pagamento e cancelamento são na Kiwify/painel.

## 8. Medição

`src/lib/analytics.ts` com uma função única `track(evento, dados)` (não faz nada sem consentimento). Eventos:
`cta_gratis_click` (com a seção de origem: topo, hero, planos, final), `plano_click` (qual plano), `entrar_click`,
`faq_open`, `scroll_planos`. Respeite UTM. Sem dados pessoais nos eventos.

## 9. Publicação

- `Dockerfile` em dois estágios (build do Vite → servidor estático **nginx** ou Caddy) + `docker-compose.yml` simples,
  com cabeçalhos de segurança (CSP restritiva, `X-Content-Type-Options`, `Referrer-Policy`, HSTS) e cache longo para
  arquivos com hash.
- O sistema do painel usa Caddy com HTTPS automático. Descreva em `PUBLICAR.md` como apontar o domínio do site de vendas
  (DNS) e como subir no mesmo servidor sem derrubar o painel (porta e `Caddyfile`). **Não altere o servidor sozinho**:
  entregue os comandos e espere o dono executar.
- `.env.example` com `VITE_PANEL_URL`, `VITE_SITE_URL`, IDs de análise (vazios). **Nunca** commitar `.env`.

## 10. Fases

1. **Base:** projeto Vite+React+TS, tokens da paleta, fontes, layout, Header/Footer, Button, estrutura de pastas, testes.
2. **Página inicial completa** seguindo a referência, responsiva, com planos em `plans.ts` e links com UTM.
3. **SEO + desempenho + acessibilidade + cookies/analytics**, pré-render, sitemap, imagens sociais, Lighthouse ≥ 90.
4. **Integração com o backend** (6.2 fase 2 e 6.3), com o dono acompanhando.
5. **Publicação:** Dockerfile, `PUBLICAR.md`, checklist final.

Ao fim de cada fase: rode lint, testes e build, mostre o que ficou pronto e **peça a aprovação do dono** antes da próxima.

## 11. Regras de trabalho

- Responda **sempre em português do Brasil**, em linguagem simples (o dono não é programador).
- Git: `git init` aqui, commits pequenos **direto na `main`**, mensagens em português, **sem** linha `Co-Authored-By`, sem CI.
  Não dê `git push` sem o dono pedir.
- Segredos: nunca commitar `.env`, chaves ou prints com dados reais. `.gitignore` desde o primeiro commit
  (`node_modules`, `dist`, `.env*`, exceto `.env.example`).
- Antes de instalar dependência grande, diga qual e por quê. Prefira poucas e mantidas; fixe versões.
- Não invente dado, número, depoimento nem captura de tela. Se faltar algo, **pergunte**.
- Não mexa em `/srv/apps/sa/app-boot`. No `/srv/apps/sa/Boot-Telegram` só faça o que a seção 6.3 descreve, com aprovação.
- Se algo na referência visual conflitar com acessibilidade ou com as regras da seção 7, siga as regras e avise o dono.

## 12. Perguntas para o dono (faça no começo, em uma só mensagem)

1. Qual será o **domínio** do site de vendas? (o painel é `bot.raizdev.com.br`)
2. Qual o **contato de suporte** (WhatsApp/Telegram) e o **e-mail**? Razão social e CPF/CNPJ para o rodapé?
3. **Preços finais** dos planos Pro e Agência? E o link de pagamento já está configurado na Kiwify?
4. Tem **capturas reais** do painel e do app, e **depoimentos reais** autorizados? Se não, deixamos essas partes fora.
5. Vai usar **Google Analytics** e/ou **Meta Pixel**? Passe os IDs quando tiver.
6. O app já está na **Google Play / App Store**? (se sim, entram os botões de download; se não, ficam ocultos)
7. Posso alterar o backend como descrito em 6.3 (aceitar `?plan=` no cadastro e criar a rota pública de planos)?
