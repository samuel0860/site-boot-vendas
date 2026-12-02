# Como publicar o site de vendas

> O site é só arquivos estáticos (nginx em um container). **Nada aqui mexe no painel.**
> Execute os comandos você mesmo, na ordem. Antes, troque os `TODO` de `src/config/site.ts` pelos dados reais.

## 1. Apontar o domínio (DNS)
No lugar onde o domínio foi registrado, crie um registro **A** do domínio do site (ex.: `www` e o domínio raiz)
apontando para o **IP do servidor** (o mesmo do painel). Espere propagar (minutos a algumas horas).

## 2. Subir o container (porta 8081, só local)
```bash
cd /srv/apps/sa/site-vendas-bot
cp .env.example .env        # edite: VITE_SITE_URL com o domínio final
docker compose --env-file .env up -d --build
curl -I http://127.0.0.1:8081/   # deve responder 200
```
Isso **não derruba o painel**: o site usa um container próprio e a porta 8081, só acessível de dentro do servidor.

## 3. HTTPS com o Caddy
O painel usa Caddy com HTTPS automático. Há duas formas, escolha uma:

**A) Adicionar um bloco no Caddyfile existente** (`/srv/apps/sa/Boot-Telegram/Caddyfile`):
```
meusite.com.br, www.meusite.com.br {
	encode gzip
	reverse_proxy host.docker.internal:8081
}
```
Se o Caddy roda dentro do Docker, ele precisa alcançar o host (`extra_hosts: ["host.docker.internal:host-gateway"]`
no serviço do Caddy). Depois: `docker compose exec caddy caddy reload --config /etc/caddy/Caddyfile`.

**B) Um Caddy separado só do site** (não toca no do painel). Peça e eu preparo.

## 4. Conferir
- Abra `https://seudominio/` e clique em **Começar grátis**: deve abrir o cadastro do painel.
- Teste com `?utm_source=teste` na URL do site: o link do painel deve carregar o `utm_source`.
- Envie `https://seudominio/sitemap.xml` ao Google Search Console.

## Atualizar depois de mudar o site
```bash
git pull && docker compose --env-file .env up -d --build
```

## Pendências antes de anunciar
- Trocar os `TODO` (suporte, e-mail, razão social, CNPJ) em `src/config/site.ts`.
- Definir os preços finais em `src/config/plans.ts` (hoje: R$ 49 e R$ 129, provisórios).
- Trocar as ilustrações do painel/app pelas capturas reais.
- `?plan=pro` e `?plan=agencia` só terão efeito no painel quando o backend aceitar o parâmetro (fase 4, não feita).
