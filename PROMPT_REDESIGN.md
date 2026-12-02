# PROMPT — Levar o novo visual do site de vendas para o Painel e para o App

> Como usar: abra o Claude Code em `/srv/apps/sa` (a pasta que contém os três projetos) e peça:
> **"Siga o PROMPT_REDESIGN.md que está em site-vendas-bot"**.
> Responda **sempre em português do Brasil**, em linguagem simples (o dono não é programador): conversa, comentários,
> textos da tela, commits e documentação.

---

## 1. Contexto e objetivo

Existem três projetos do **Achadinho Pro**:

| Projeto | Pasta | O que é |
|---|---|---|
| **Site de vendas** (referência de visual, já pronto) | `/srv/apps/sa/site-vendas-bot` (GitHub: `samuel0860/site-boot-vendas`) | Página de divulgação, azul + verde-limão, muito bonita |
| **Painel** (FastAPI + Jinja + CSS próprio) | `/srv/apps/sa/Boot-Telegram` | Hoje em índigo-violeta (`#5b47f5`) |
| **App** (Flutter, Android/iOS) | `/srv/apps/sa/app-boot` | Hoje também índigo-violeta, com tema em `lib/core/theme.dart` |

**Objetivo:** o painel e o app passam a ter **a mesma identidade do site de vendas** (paleta azul + verde-limão + branco,
tipografia, formas, ícone e jeito de se mover), para o cliente sentir que é **um produto só**, do anúncio ao uso diário.

**Importante:** é uma troca de **visual**. **Não mude regras de negócio, rotas, banco de dados, API, textos de
funcionalidade nem o que cada tela faz.** O painel é uma ferramenta de trabalho usada todo dia: legibilidade e
velocidade vêm antes de enfeite.

## 2. Leia antes de começar (a fonte da verdade do visual)

No site de vendas, leia **inteiro** o que define o visual:
- `src/styles/globals.css` (cores, fontes, animações, grade, vidro) — são os **tokens**
- `src/components/Button.tsx`, `Logo.tsx`, `Header.tsx`, `Hero.tsx`, `PostCard.tsx`, `Pricing.tsx`, `Faq.tsx`, `Footer.tsx`
- `public/favicon.svg` (ícone: etiqueta de preço, azul com limão)

Depois, no painel: `static/css/admin.css` (1614 linhas, variáveis no começo), `static/css/style.css`, `static/js/theme.js`,
`templates/admin/base.html`, `_logo.html`, `_macros.html`, `login.html`, `signup.html`, `welcome.html`, `dashboard.html`,
`billing.html`. No app: `lib/core/theme.dart`, `lib/widgets/brand.dart`, `cards.dart`, `states.dart`, `earnings_chart.dart`,
`lib/features/auth`, `home`, `plan`, `menu`.

**Antes de mudar qualquer coisa**, descreva ao dono (em poucas linhas) o que você entendeu do visual novo e **mostre uma
tela de cada** (login e painel inicial no site; login e início no app) para ele aprovar o rumo. Se a ordem é pedir
aprovação ao fim de cada fase (seção 9), siga.

## 3. Paleta (obrigatória, mesma do site de vendas)

| Token | Valor | Uso |
|---|---|---|
| Azul (marca) | `#0131CD` | botões secundários, links, título, item ativo, barra lateral/topo, gráficos |
| Azul escuro | `#00165E` | texto forte, hover do azul |
| Azul noite | `#000B33` | fundo escuro (modo escuro e barra lateral), texto sobre limão |
| Azul claro | `#E8EDFF` | fundos suaves, linhas, selecionado |
| Azul suave | `#F4F6FF` | fundo geral do painel no modo claro |
| Branco | `#FFFFFF` | cartões, texto sobre azul |
| **Verde-limão** | `#B9FC01` | **botão principal (CTA)**, realce, selo, ícone de "ok", item de destaque |
| Rosa (apoio) | `#FF4FB6` | **só detalhes** (adesivo, ponto de atenção decorativo). Nunca como cor de erro nem de texto |

Regras de contraste (WCAG AA, obrigatórias):
- **Botão principal** = fundo `#B9FC01` com texto **azul noite** (`#000B33`). Nunca texto limão sobre branco ou claro.
- Texto branco sobre `#0131CD` é permitido. Texto limão só sobre azul (`#0131CD` ou mais escuro).
- No **modo claro**, o que era "cor de marca em texto/ícone" (índigo) vira **azul `#0131CD`**, nunca limão.
- **Cores de situação continuam separadas e continuam significando situação**: verde de sucesso (`--ok`), âmbar de aviso,
  vermelho de erro. **O limão NÃO substitui o verde de "ok"/"dinheiro"**, para não confundir "destaque da marca" com
  "deu certo". Mantenha o verde-escuro de texto de sucesso e o de dinheiro (`#067647`) legíveis.
- **Gráficos**: troque a série categórica por uma baseada na paleta (azul, rosa, limão-escuro, azul-claro, etc.) e
  **valide o contraste e a diferença entre cores** (inclusive para daltônicos) nos dois temas. Se o limão `#B9FC01` não
  tiver contraste suficiente no fundo claro, use `#8FC700` (limão escuro) ou contorno.
- Defina **tudo como variável/token**. Nenhuma cor solta no código. Remova o índigo antigo (`#5b47f5`, `#4a36e3`, `#6d5cff`,
  `#7c6cff`, `#8f81ff`) e confirme com busca que não sobrou nenhum.

## 4. Identidade visual a levar

- **Tipografia:** títulos em **Sora** (700/800), texto em **Inter**. **Hospede as fontes** (arquivos `.woff2` no painel; `assets/fonts`
  no app), sem Google Fonts em tempo de execução (LGPD e velocidade). O painel já hospeda a Inter; adicione a Sora.
- **Formas:** cantos bem arredondados (cartões `20–28px`, botões e etiquetas em formato de pílula), sombras suaves.
  No painel, a densidade das tabelas e formulários **continua compacta** (é ferramenta de trabalho): arredonde, não infle.
- **Botões:** principal = pílula limão com texto azul noite; secundário = pílula azul com texto branco; contorno = borda branca
  sobre azul. Estado de foco **visível**.
- **Barra lateral e topo do painel:** azul `#0131CD` (ou azul noite no escuro), item ativo em pílula limão ou branca, logo
  do site de vendas (etiqueta de preço, azul/limão).
- **Fundo das telas de entrada** (login, cadastro, esqueci a senha, boas-vindas): o **azul com grade quadriculada** do
  herói do site de vendas, com um cartão branco arredondado no centro e o botão limão. É onde o visual "wow" entra.
- **Cartões do dashboard:** brancos, arredondados, com ícone dentro de quadrado limão/azul-claro; números grandes em Sora.
- **Detalhes que dão vida (com moderação):** pequenas animações de entrada, ícone que flutua, ponto que pulsa em "bot ligado",
  rabisco/estrela limão em estados vazios e telas de boas-vindas. **Nada que atrapalhe a leitura de tabelas e formulários.**
- **Movimento:** respeite `prefers-reduced-motion` (painel) e as configurações de acessibilidade do sistema (app): sem
  movimento para quem desligou.
- **Modo escuro:** mantém existindo (hoje o painel tem botão de tema e o app tem tema escuro). Fundo **azul noite**
  `#000B33`/`#050B24` em vez do preto puro, cartões um tom acima, limão como destaque. Teste os dois modos em todas as telas.
- **Ícone e marca:** o ícone novo é o `favicon.svg` do site de vendas (etiqueta de preço azul com limão). Troque
  o favicon, os ícones PWA (`static/pwa/*`, incluindo a versão *maskable*) e o ícone do app (Android e iOS). Veja como o
  ícone do app é gerado (pasta `tool/`, `assets/icon`) e refaça do mesmo jeito.

## 5. Painel (`/srv/apps/sa/Boot-Telegram`)

1. **Tokens primeiro:** troque as variáveis do começo de `static/css/admin.css` (`:root` e `:root[data-theme="dark"]`) pelos
   valores da paleta. Como o CSS usa variáveis (`--primary`, `--bg`, `--surface`...), **a maior parte do painel muda só por
   aqui**. Mapa sugerido:
   - `--primary` → azul `#0131CD`; `--primary-hover` → `#00165E`; `--primary-soft/-line` → derivados do azul
   - `--on-primary` → branco; **botão "principal/CTA" (`.btn-primary` ou equivalente) → fundo `#B9FC01`, texto `#000B33`**
   - `--bg` → `#F4F6FF`; `--surface` → `#FFFFFF`; `--border` → derivado do azul claro `#E8EDFF`
   - `--text` → `#00165E`/azul noite; `--muted` → cinza-azulado com contraste ≥ 4.5:1
   - escuro: `--bg` → `#050B24`, `--surface` → `#0A1236`, `--primary` → `#4F7BFF` (azul mais claro, contraste no escuro) e limão como destaque
   - mantenha `--ok/--warn/--danger/--info` e seus `-soft/-line/-text` (situação)
   - `--series-1..4` → série nova validada (seção 3)
2. **Componentes:** botões em pílula, campos com borda arredondada e foco azul, etiquetas (badges) em pílula, tabelas com
   cabeçalho azul claro, modais arredondados. Ajuste a barra lateral, o topo e o seletor de tema.
3. **Telas de entrada** (`login.html`, `signup.html`, `forgot.html`, `welcome.html`): fundo azul com grade, cartão branco,
   logo novo, botão limão. Os **textos de Termos/LGPD, campos e validações ficam exatamente iguais**.
4. **Fontes:** adicionar `static/fonts/Sora-latin.woff2` (peso 700/800) e `@font-face`; títulos (`h1`, `h2`, números de
   destaque) em Sora, o resto em Inter.
5. **Ícones/PWA/favicon:** trocar pelos novos (recoloridos; gerar PNGs 192/512/maskable/apple-touch a partir do SVG) e
   `theme_color`/`background_color` do manifesto para `#0131CD`.
6. **E-mails e páginas legais** (`terms.html`, `privacy.html`, `static/pwa/offline.html`): mesmas cores e fontes.
7. **Gráficos** (`static/js`, SVG/Canvas): usar as variáveis novas.
8. Não mexa em Python, rotas, modelos nem migrações. Rode `make test` ao fim (nada pode quebrar) e **abra as telas no
   navegador em 360, 768 e 1440 px, nos dois temas**, conferindo cada tela principal: login, cadastro, início/dashboard,
   promoções (configuração e ofertas), planos/meu plano, conteúdos, usuários, assinaturas, financeiro, ajuda.
   A pasta `prints-painel/` tem as capturas **atuais**: gere novas depois e **peça ao dono para aprovar** antes de substituir.

## 6. App (`/srv/apps/sa/app-boot`)

1. **`lib/core/theme.dart`:** é o ponto central (classe `AppColors` e `AppTheme`). Troque os valores de `AppColors.light` e
   `AppColors.dark` e o `ColorScheme` pela paleta. `primary` = azul `#0131CD`; **botão `FilledButton` principal = limão
   `#B9FC01` com texto `#000B33`**; `OutlinedButton` com contorno azul; `surface2`, `border`, `primarySoft` derivados.
   Mantenha `ok/warn/danger/info/money` como cores de **situação** (não use limão para "ok").
2. **Tipografia:** adicionar `assets/fonts/Sora-*.ttf` e `Inter-*.ttf` em `pubspec.yaml` (hoje a seção `fonts:` está
   comentada); `textTheme` com Sora nos títulos e números. **Sem baixar fonte da internet em tempo de execução.**
3. **Formas e componentes:** `cardTheme`, `inputDecorationTheme`, `navigationBarTheme`, `appBarTheme`, `chipTheme`,
   `dialogTheme`, `bottomSheetTheme` com cantos arredondados e pílulas; ver `lib/widgets/cards.dart`, `states.dart`,
   `dialogs.dart`.
4. **Telas de entrada** (`lib/features/auth`): fundo azul com a grade (um `CustomPainter` simples ou `DecoratedBox`),
   cartão branco, logo novo, botão limão. **Fluxo de login/cadastro, validações e Termos ficam iguais.**
5. **Logo/ícone:** `lib/widgets/brand.dart` (`AppLogo`) e `assets/icon/*`; regerar ícones **Android** (adaptive icon: frente
   limão/azul, fundo azul) e **iOS**, e a tela de abertura (splash) em azul. Veja `tool/` para o gerador de ícone atual.
6. **Gráfico de ganhos** (`lib/widgets/earnings_chart.dart`) e o fluxo do bot (`bot_flow_chart_test.dart` cobre): usar a
   série nova validada.
7. **Animações:** discretas (entrada de cartões, ponto "bot ligado" pulsando), desligadas quando o sistema pede menos
   movimento (`MediaQuery.disableAnimations`).
8. **Paridade com o painel:** os dois devem parecer irmãos. Atualize `PARIDADE.md` com a nova paleta.
9. Rode `flutter analyze` e `flutter test` (devem continuar passando). Gere o APK de teste, **abra no emulador/celular e
   confira as telas principais nos dois modos (claro e escuro)**, em telas pequenas (360 dp) e grandes. Não publique nas
   lojas nem mexa em assinatura/versão sem o dono pedir.

## 7. Regras de acessibilidade e qualidade (valem para os dois)

- Contraste AA em **todos** os pares texto/fundo, nos dois modos. Use um verificador de contraste e anote os resultados
  dos pares principais no relatório final.
- Foco visível e navegação por teclado no painel; áreas de toque ≥ 44–48 px no app.
- Nunca passar informação **só pela cor** (erro/sucesso também com ícone e texto).
- Desempenho: sem imagens pesadas novas; nada de biblioteca nova sem avisar o dono.
- Não copie nada que não seja do site de vendas (logos, nomes e fotos de terceiros).

## 8. Perguntas ao dono (uma mensagem só, no começo)

1. Quer o **modo escuro** mantido (recomendado) ou só o claro?
2. A **barra lateral do painel** deve ser **azul `#0131CD`** (mais forte, como o site) ou **azul noite `#000B33`** (mais sóbria)?
3. As **telas de entrada** (login/cadastro) podem ter o fundo azul com grade e animações (como o topo do site de vendas)?
4. Posso **trocar o ícone do app** (Android/iOS) agora? Isso exige nova versão nas lojas.
5. Onde está o **gerador do ícone do app** (ou prefere que eu monte um script novo a partir do `favicon.svg`)?

## 9. Fases (peça aprovação do dono ao fim de cada uma)

1. **Painel — tokens e componentes** (seção 5, itens 1, 2, 4): o painel inteiro já muda de cor. Mostrar capturas.
2. **Painel — telas de entrada, ícones, PWA, gráficos e páginas legais** (itens 3, 5, 6, 7).
3. **App — tema, fontes e componentes** (seção 6, itens 1–3 e 6).
4. **App — telas de entrada, ícone, splash e animações** (itens 4, 5, 7).
5. **Conferência final:** busca por cores antigas, contraste, testes, capturas novas dos dois, atualização dos documentos
   (`README`, `PARIDADE.md`, `docs`). Lista do que o dono precisa fazer para publicar.

Ao fim de cada fase: rode os testes, mostre o que ficou pronto (com imagens) e **espere a aprovação** antes da próxima.

## 10. Regras de trabalho

- Responda **sempre em português do Brasil**, linguagem simples.
- Git: um commit por assunto, mensagens em português, direto na `main` de cada repositório, **sem** `Co-Authored-By`.
  **Não dê `git push`** sem o dono pedir. Commits do painel e do app ficam em seus próprios repositórios.
- **Não** altere o servidor de produção. Ao terminar, entregue os comandos de atualização (`git pull`,
  `docker compose up -d --build` no painel; build e envio do app) e espere o dono executar.
- Nunca commitar `.env`, chaves ou capturas com dados reais de clientes.
- Se algo na paleta conflitar com acessibilidade ou com o significado das cores de situação, **siga a acessibilidade e a
  semântica, e avise o dono**.
- Não invente dados nem telas. Se faltar algo, **pergunte**.
