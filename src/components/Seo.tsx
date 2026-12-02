import { Head } from 'vite-react-ssg'
import { SITE } from '../config/site'

interface Props { titulo: string; descricao?: string; caminho: string; noindex?: boolean; jsonLd?: object[] }

export function Seo({ titulo, descricao = SITE.description, caminho, noindex = false, jsonLd = [] }: Props) {
  const url = `${SITE.url.replace(/\/$/, '')}${caminho}`
  const imagem = `${SITE.url.replace(/\/$/, '')}/og.png`
  return (
    <Head>
      <title>{titulo}</title>
      <meta name="description" content={descricao} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={titulo} />
      <meta property="og:description" content={descricao} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imagem} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={titulo} />
      <meta name="twitter:description" content={descricao} />
      <meta name="twitter:image" content={imagem} />
      {jsonLd.map((d, i) => <script key={i} type="application/ld+json">{JSON.stringify(d)}</script>)}
    </Head>
  )
}
